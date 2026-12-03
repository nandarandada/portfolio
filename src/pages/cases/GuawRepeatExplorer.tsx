import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { decisionPath, type CaseOutcome, type RepeatOption } from '../../content/cases/guaw';
import motionStyles from '../../components/case/CaseMotion.module.css';
import styles from './GuawCase.module.css';
import { t } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * The three Guaw & Repeat explorations, one at a time, in the case system's pill tabs (CaseSwitch).
 * The screen itself is the control: its drawn checkbox or “más info” switches to the state drawn for
 * it (hotspots); design alternatives (colour studies, button position) are small previews beneath.
 * Only states drawn in the design file exist: choosing a variant never drawn with the current
 * interaction falls back to the drawn one. Nothing is simulated: every state is the original crop.
 * The option that went live carries an "Implemented" tag.
 */
export function GuawRepeatExplorer({ options, outcome, label }: { options: RepeatOption[]; outcome?: CaseOutcome; label: string }) {
  const base = useId();
  const [active, setActive] = useState(() => Math.max(0, options.findIndex((o) => o.implemented)));
  const [stateIndex, setStateIndex] = useState<number[]>(() => options.map(() => 0));
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const option = options[active];
  const current = option.states[stateIndex[active]];

  const moveTab = (to: number) => {
    const n = (to + options.length) % options.length;
    setActive(n);
    tabRefs.current[n]?.focus();
  };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    if (e.key === 'ArrowRight') moveTab(i + 1);
    if (e.key === 'ArrowLeft') moveTab(i - 1);
    if (e.key === 'Home') moveTab(0);
    if (e.key === 'End') moveTab(options.length - 1);
  };

  const variants = option.controls.filter((c) => c.kind === 'variant');

  /** The drawn state a variant thumbnail shows: with the current interaction values if drawn. */
  const stateFor = (control: string, value: string) =>
    option.states.find((s) => s.values[control] === value && Object.entries(current.values).every(([k, v]) => k === control || s.values[k] === v)) ??
    option.states.find((s) => s.values[control] === value);

  const choose = (control: string, value: string) => {
    const exact = option.states.findIndex(
      (s) => s.values[control] === value && Object.entries(current.values).every(([k, v]) => k === control || s.values[k] === v),
    );
    const next = exact >= 0 ? exact : option.states.findIndex((s) => s.values[control] === value);
    if (next < 0) return;
    setStateIndex((list) => list.map((n, i) => (i === active ? next : n)));
  };

  return (
    <div className={styles.explorer}>
      <div role="tablist" aria-label={label} className={motionStyles.switchTabs}>
        {options.map((o, i) => (
          <button
            key={o.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={cx(motionStyles.switchTab, i === active && motionStyles.switchTabActive, styles.optionTab)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {o.name}: {o.title}
            {o.implemented && <span className={styles.implementedTag}>{t("Implemented")}</span>}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} className={styles.explorerPanel}>
        <div className={styles.explorerMain}>
          {/* the screen itself is the control: its drawn checkbox or “más info” changes it */}
          {option.hint ? <p className={styles.explorerHint}>{option.hint}</p> : option.note && <p className={styles.explorerNote}>{option.note}</p>}

          {/* every drawn state of this option, stacked: the chosen one fades in */}
          <div className={styles.explorerStage}>
            {option.states.map((s, i) => (
              <img
                key={s.media.id}
                src={s.media.src} {...responsive(s.media.src)}
                alt={i === stateIndex[active] ? s.media.alt : ''}
                aria-hidden={i === stateIndex[active] ? undefined : true}
                decoding="async"
                className={cx(styles.explorerImage, i === stateIndex[active] && styles.explorerImageActive)}
              />
            ))}
            {current.hotspots?.map((h) => (
              <button
                key={`${current.media.id}-${h.control}`}
                type="button"
                className={styles.hotspot}
                style={{ left: `${h.rect[0]}%`, top: `${h.rect[1]}%`, width: `${h.rect[2]}%`, height: `${h.rect[3]}%` }}
                aria-label={h.label}
                onClick={() => choose(h.control, h.to)}
              />
            ))}
          </div>

          {/* design alternatives (colour studies, button position): small previews to switch */}
          {variants.map((control) => (
            <div key={control.name} role="group" aria-label={control.name} className={styles.variants}>
              <span className={styles.controlName}>{control.name}</span>
              <div className={styles.variantRow}>
                {control.values.map((value) => {
                  const target = stateFor(control.name, value);
                  if (!target) return null;
                  const on = current.values[control.name] === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={on}
                      className={cx(styles.variant, on && styles.variantOn)}
                      onClick={() => choose(control.name, value)}
                    >
                      <span className={styles.variantThumb}>
                        <img src={target.media.src} {...responsive(target.media.src)} alt="" loading="lazy" decoding="async" />
                      </span>
                      <span className={styles.variantName}>{value}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.explorerSide}>
          <h3 className={styles.explorerTitle}>
            {option.title}
            {option.implemented && <span className={styles.srOnly}>{' '}{t("(implemented)")}</span>}
          </h3>
          <p className={styles.explorerIntent}>{option.intent}</p>

          <dl className={styles.traits}>
            {option.traits.map((trait) => (
              <div key={trait.label} className={styles.trait}>
                <dt>{trait.label}</dt>
                <dd>{trait.value}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.tradeOff}>
            <span className={styles.tradeOffLabel}>{t("Trade-off")}</span>
            {option.tradeOff}
          </p>

          {/* the implemented option carries the decision: how it got there, and what it leaves out */}
          {option.implemented && outcome && (
            <dl className={styles.sideOutcome}>
              <div>
                <dt className={styles.outcomeHead}>
                  <span className={styles.implementedTag}>{t("Implemented")}</span>
                  <span className={styles.outcomeLabel}>{t(decisionPath)}</span>
                </dt>
              </div>
              <div>
                <dt className={styles.outcomeLabel}>{t("What it leaves out")}</dt>
                <dd>{outcome.leavesOut}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}
