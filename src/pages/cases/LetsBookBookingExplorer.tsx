import { useEffect, useId, useMemo, useRef, useState, type Ref } from 'react';
import type { BookingPayment, BookingRate, BookingRoom } from '../../content/cases/letsBook';
import { booking as bookingData } from '../../content/cases/letsBook';
import styles from './LetsBookCase.module.css';
import { t, tf } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

const brl = (n: number) => `R$ ${n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const paymentPt: Record<BookingPayment, string> = { both: 'Pague no hotel ou agora', now: 'Pague agora', hotel: 'Pague no hotel' };
const paymentEn: Record<BookingPayment, string> = { both: 'pay now or at the hotel', now: 'pay now', hotel: 'pay at the hotel' };

/** Payment and refund conditions: the rule compares these two, nothing else. */
const conditionKey = (rate: BookingRate) => `${rate.payment}|${rate.refundable}`;
const conditionText = (rate: BookingRate) =>
  [paymentPt[rate.payment], rate.refundable ? 'Cancelamento grátis' : 'Não reembolsável', rate.breakfast ? 'Café da manhã cortesia' : 'Sem café da manhã'].join(' • ');
const conditionEn = (rate: BookingRate) => `${t(paymentEn[rate.payment])}, ${rate.refundable ? t('free cancellation') : t('non-refundable')}`;

type Modal = { kind: 'adults'; key: string; value: number; need: number } | { kind: 'capacity'; placed: number; total: number } | null;

/**
 * A retrospective prototype of the booking rules, on the configuration that went live: room cards
 * with every rate expanded. Documented behaviour only:
 * - the first rate chosen sets the payment and refund conditions; rates that differ are disabled in
 *   every room, with the original message (scenarios 1–3 on the 2020 board);
 * - choosing more rooms than adults asks to add adults (Aumentar / Não);
 * - the cart counts the people placed; continuing short of the search offers “Alterar minha busca”
 *   or “Escolher mais quartos”;
 * - the cart multiplies nightly prices by nights, shows the savings and the payment line, and keeps
 *   the total as an estimate until guests are placed in the next step.
 */
export function LetsBookBookingExplorer() {
  const data = bookingData;
  const base = useId();
  const [adults, setAdults] = useState(data.search.adults);
  const [children, setChildren] = useState(data.search.children);
  const [qty, setQty] = useState<Record<string, number>>({});
  // the live configuration showed every rate of an open room expanded; the prototype opens the first room
  // only, to keep its footprint short (the second opens with its Tarifas button)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => Object.fromEntries(data.rooms.slice(1).map((r) => [r.id, true])),
  );
  const [modal, setModal] = useState<Modal>(null);
  const [done, setDone] = useState(false);
  const [explain, setExplain] = useState(() =>
    t('Choose a number of rooms for any rate. The first rate you choose sets the payment and refund conditions for the whole booking.'),
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const adultsMinus = useRef<HTMLButtonElement>(null);
  const roomsRef = useRef<HTMLDivElement>(null);
  /** The control that opened a modal: focus returns to it when the modal closes without a target. */
  const trigger = useRef<HTMLElement | null>(null);

  const rateById = useMemo(() => new Map(data.rates.map((r) => [r.id, r])), [data.rates]);
  const roomById = useMemo(() => new Map(data.rooms.map((r) => [r.id, r])), [data.rooms]);

  const lines = Object.entries(qty)
    .filter(([, n]) => n > 0)
    .map(([key, n]) => {
      const [roomId, rateId] = key.split(':');
      return { key, n, room: roomById.get(roomId)!, rate: rateById.get(rateId)! };
    });

  const lock = lines[0]?.rate;
  const lockKey = lock ? conditionKey(lock) : null;
  const roomsTotal = lines.reduce((sum, l) => sum + l.n, 0);
  const total = lines.reduce((sum, l) => sum + l.n * l.rate.price * data.nights, 0);
  const saved = lines.reduce((sum, l) => sum + (l.rate.was ? l.n * (l.rate.was - l.rate.price) * data.nights : 0), 0);
  const people = adults + children;
  const placedChildren = Math.min(children, lines.reduce((sum, l) => sum + l.n * l.room.children, 0));
  const placedAdults = Math.min(adults, lines.reduce((sum, l) => sum + l.n * l.room.adults, 0));
  const placed = placedAdults + placedChildren;

  const usedInRoom = (roomId: string, exceptRate?: string) =>
    lines.filter((l) => l.room.id === roomId && l.rate.id !== exceptRate).reduce((sum, l) => sum + l.n, 0);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (modal && !d.open) {
      trigger.current = document.activeElement as HTMLElement | null;
      d.showModal();
      d.querySelector<HTMLButtonElement>('button')?.focus();
    }
    if (!modal && d.open) d.close();
  }, [modal]);

  const apply = (key: string, value: number) => {
    const next = { ...qty, [key]: value };
    const remaining = Object.values(next).some((n) => n > 0);
    setQty(next);
    setDone(false);
    const rate = rateById.get(key.split(':')[1])!;
    if (!remaining) {
      setExplain(t('The cart is empty, so every rate is available again.'));
    } else if (!lock) {
      const same = data.rates.filter((r) => r.id !== rate.id && conditionKey(r) === conditionKey(rate)).map((r) => r.name);
      setExplain(
        tf('Conditions set: {conditions}. Rooms in one booking must share payment and refund conditions, so rates with other conditions are now unavailable in every room{rest}.', {
          conditions: conditionEn(rate),
          rest: same.length ? tf('; {names} shares them and stays open', { names: same.join(', ') }) : '',
        }),
      );
    } else {
      setExplain(tf('The cart updated: {count} × {rate}, {nights} nights each.', { count: value, rate: rate.name, nights: data.nights }));
    }
  };

  const change = (room: BookingRoom, rate: BookingRate, value: number) => {
    const key = `${room.id}:${rate.id}`;
    const nextRooms = roomsTotal - (qty[key] ?? 0) + value;
    if (nextRooms > adults) {
      setModal({ kind: 'adults', key, value, need: nextRooms });
      setExplain(t('Every room needs at least one adult: more rooms than adults asks before going on.'));
      return;
    }
    apply(key, value);
  };

  const proceed = () => {
    if (placed < people) {
      setModal({ kind: 'capacity', placed, total: people });
      setExplain(t('The rooms must hold everyone in the search. Instead of an error, two ways forward.'));
      return;
    }
    setDone(true);
    setExplain(t('Everyone is placed. In the next step the guests are distributed among the rooms, and the estimate becomes the final price.'));
  };

  const closeModal = (focus?: 'adults' | 'rooms') => {
    setModal(null);
    // choosing more rooms opens every room, so the other rooms' rates are in reach
    if (focus === 'rooms') setCollapsed({});
    window.setTimeout(() => {
      if (focus === 'adults') adultsMinus.current?.parentElement?.querySelector<HTMLButtonElement>('button:last-of-type')?.focus();
      if (focus === 'rooms') roomsRef.current?.querySelector<HTMLSelectElement>('select:not(:disabled)')?.focus();
      if (!focus) trigger.current?.focus();
    }, 0);
  };

  const stepper = (label: string, value: number, set: (n: number) => void, min: number, max: number, minReason?: string, ref?: Ref<HTMLButtonElement>) => (
    <div className={styles.bkStepper} role="group" aria-label={label}>
      <span className={styles.bkStepperLabel}>{label}</span>
      <button
        ref={ref}
        type="button"
        className={styles.bkStep}
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label={`Menos ${label.toLowerCase()}`}
        title={value <= min && minReason ? minReason : undefined}
      >
        −
      </button>
      <output className={styles.bkStepValue} aria-live="polite">
        {value}
      </output>
      <button type="button" className={styles.bkStep} onClick={() => set(value + 1)} disabled={value >= max} aria-label={`Mais ${label.toLowerCase()}`}>
        +
      </button>
    </div>
  );

  return (
    <div className={styles.bk}>
      <div className={styles.bkApp}>
        {/* the search, as the engine's bar: dates fixed, the party editable */}
        <div className={styles.bkSearch}>
          <div className={styles.bkHotel}>
            <strong>{data.hotel}</strong>
            <span>
              {data.place} · {data.nights} noites
            </span>
          </div>
          <div className={styles.bkParty}>
            {stepper(
              'Adultos',
              adults,
              (n) => {
                setAdults(n);
                setDone(false);
              },
              Math.max(1, roomsTotal),
              12,
              'É necessário pelo menos um adulto em cada quarto selecionado.',
              adultsMinus,
            )}
            {stepper(
              'Crianças',
              children,
              (n) => {
                setChildren(n);
                setDone(false);
              },
              0,
              6,
            )}
          </div>
        </div>

        <div className={styles.bkBody}>
          <div ref={roomsRef} className={styles.bkRooms}>
            <p className={styles.bkTitle}>Nossas sugestões para você</p>
            {data.rooms.map((room) => {
              const left = room.available - usedInRoom(room.id);
              const open = !collapsed[room.id];
              const listId = `${base}-${room.id}`;
              return (
                <article key={room.id} className={styles.bkRoom} aria-labelledby={`${listId}-name`}>
                  <header className={styles.bkRoomHead}>
                    <img src={room.photo} {...responsive(room.photo)} alt={room.photoAlt} className={styles.bkPhoto} loading="lazy" decoding="async" />
                    <div className={styles.bkRoomInfo}>
                      <h4 id={`${listId}-name`} className={styles.bkRoomName}>
                        {room.name}
                      </h4>
                      <p className={styles.bkCapacity}>{room.capacity}</p>
                      {left > 0 && <p className={styles.bkLeft}>Restam {left} quartos!</p>}
                    </div>
                    <button
                      type="button"
                      className={styles.bkToggle}
                      aria-expanded={open}
                      aria-controls={listId}
                      onClick={() => setCollapsed((c) => ({ ...c, [room.id]: open }))}
                    >
                      Tarifas <span aria-hidden="true">{open ? '−' : '+'}</span>
                    </button>
                  </header>
                  <ul id={listId} className={styles.bkRates} hidden={!open}>
                    {data.rates.map((rate) => {
                      const key = `${room.id}:${rate.id}`;
                      const n = qty[key] ?? 0;
                      const blocked = lockKey !== null && conditionKey(rate) !== lockKey && n === 0;
                      const max = room.available - usedInRoom(room.id, rate.id);
                      const reasonId = `${key}-why`;
                      return (
                        <li key={rate.id} className={cx(styles.bkRate, blocked && styles.bkRateBlocked, n > 0 && styles.bkRateOn)}>
                          <div className={styles.bkRateText}>
                            <p className={styles.bkRateName}>
                              {rate.name}
                              {rate.suggested && <span className={styles.bkSuggested}>Sugerida</span>}
                            </p>
                            <p className={styles.bkConditions}>{conditionText(rate)}</p>
                            {blocked && (
                              <p id={reasonId} className={styles.bkWhy}>
                                {data.messages.incompatible}
                              </p>
                            )}
                          </div>
                          <div className={styles.bkPrice}>
                            {rate.was && (
                              <p className={styles.bkWas}>
                                <span className={styles.bkOff}>-{Math.round((1 - rate.price / rate.was) * 100)}%</span> <s>{brl(rate.was)}</s>
                              </p>
                            )}
                            <p className={styles.bkNight}>
                              {brl(rate.price)} <span>/noite</span>
                            </p>
                            <p className={styles.bkStay}>
                              Total {data.nights} noites {brl(rate.price * data.nights)} | 1 Quarto
                            </p>
                          </div>
                          <label className={styles.bkQty}>
                            <span className={styles.bkQtyLabel}>Nº de quartos</span>
                            <select
                              value={n}
                              disabled={blocked || (max === 0 && n === 0)}
                              aria-describedby={blocked ? reasonId : undefined}
                              onChange={(e) => change(room, rate, Number(e.target.value))}
                            >
                              {Array.from({ length: Math.max(n, max) + 1 }, (_, i) => (
                                <option key={i} value={i}>
                                  {i}
                                </option>
                              ))}
                            </select>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* the cart: V2's header, lines multiplied by nights, the count and the payment line */}
          <section className={styles.bkCart} aria-label="Seu carrinho">
            <div className={styles.bkCartHead}>
              <strong>{data.hotel}</strong>
              <span>
                {data.place} · {data.nights} noites
              </span>
            </div>
            {lines.length === 0 ? (
              <p className={styles.bkEmpty}>
                {data.messages.empty}
                <span>Estamos muito ansiosos para receber você!</span>
              </p>
            ) : (
              <ul className={styles.bkLines}>
                {lines.map((l) => (
                  <li key={l.key}>
                    <div>
                      <strong>{l.room.name}</strong>
                      <span>
                        {l.n} × {l.rate.name}
                      </span>
                      <span>
                        {brl(l.rate.price)} x {data.nights} noites
                      </span>
                    </div>
                    <span className={styles.bkLineTotal}>{brl(l.n * l.rate.price * data.nights)}</span>
                    <button type="button" className={styles.bkRemove} aria-label={`Remover ${l.room.name}, ${l.rate.name}`} onClick={() => apply(l.key, 0)}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {lines.length > 0 && (
              <div className={styles.bkTotal}>
                <p className={styles.bkTotalRow}>
                  <span>Total</span>
                  <strong>{brl(total)}*</strong>
                </p>
                <p className={styles.bkPayLine}>
                  {lock && (lock.payment === 'hotel' ? 'Pague no hotel' : `${paymentPt[lock.payment]} em até 8x de ${brl(total / 8)}`)}
                  {lock && <> · {lock.refundable ? 'Cancelamento grátis' : 'Não reembolsável'}</>}
                </p>
                <p className={styles.bkFine}>* Taxas e impostos inclusos</p>
                {saved > 0 && <p className={styles.bkSaved}>Você economizou {brl(saved)}</p>}
                <p className={styles.bkFine}>{data.messages.estimate}</p>
              </div>
            )}
            <div className={styles.bkCount}>
              <p aria-live="polite">{placed >= people ? 'Você acomodou todas as pessoas' : `Você acomodou ${placed} de ${people} pessoas`}</p>
              <span className={styles.bkBar} aria-hidden="true">
                <span style={{ width: `${people ? Math.min(100, (placed / people) * 100) : 0}%` }} />
              </span>
            </div>
            {done ? (
              <p className={styles.bkDone} role="status">
                Tudo certo. No próximo passo, você distribui os hóspedes nos quartos.
              </p>
            ) : (
              <button type="button" className={styles.bkContinue} disabled={lines.length === 0} onClick={proceed}>
                Continuar
              </button>
            )}
          </section>
        </div>
      </div>

      {/* what the rules just did, in the visitor's language (the product itself stays in Portuguese) */}
      <p className={styles.bkExplain} aria-live="polite">
        <span className={styles.bkExplainLabel}>{t('What the rules did')}</span>
        {explain}
      </p>

      <dialog
        ref={dialog}
        className={styles.bkDialog}
        aria-labelledby={`${base}-modal`}
        onCancel={(e) => {
          e.preventDefault();
          closeModal();
        }}
      >
        {modal?.kind === 'adults' && (
          <div className={styles.bkModal}>
            <p id={`${base}-modal`} className={styles.bkModalTitle}>
              {data.messages.adults}
            </p>
            <p>{data.messages.adultsAsk}</p>
            <p className={styles.bkModalChange} aria-label={`De ${adults} para ${modal.need} adultos`}>
              {adults} adultos <span aria-hidden="true">→</span> {modal.need} adultos
            </p>
            <div className={styles.bkModalActions}>
              <button
                type="button"
                className={styles.bkPrimary}
               
                onClick={() => {
                  setAdults(modal.need);
                  apply(modal.key, modal.value);
                  closeModal();
                }}
              >
                Aumentar
              </button>
              <button
                type="button"
                className={styles.bkSecondary}
                onClick={() => {
                  closeModal('rooms');
                  setExplain(t('Nothing changed: the room was not added, so every room still has an adult.'));
                }}
              >
                Não
              </button>
            </div>
          </div>
        )}
        {modal?.kind === 'capacity' && (
          <div className={styles.bkModal}>
            <p id={`${base}-modal`} className={styles.bkModalTitle}>
              Você fez uma busca para {modal.total} pessoas, mas a sua seleção de quartos só acomoda {modal.placed} pessoas.
            </p>
            <p>O que você gostaria de fazer?</p>
            <div className={styles.bkModalActions}>
              <button type="button" className={styles.bkPrimary} onClick={() => closeModal('adults')}>
                Alterar minha busca
              </button>
              <button type="button" className={styles.bkSecondary} onClick={() => closeModal('rooms')}>
                Escolher mais quartos
              </button>
            </div>
          </div>
        )}
      </dialog>
      <p className={styles.bkNote}>{data.note}</p>
    </div>
  );
}
