import Image from "next/image";

const art = "/images/rythhum";
const eyebrow = "text-xs font-bold uppercase tracking-[0.18em] rh-desktop:text-sm";
const sectionTitle = "mt-3 text-balance font-serif text-3xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-5xl rh-desktop:text-[3.5rem]";
const modeTitle = "mt-3 font-serif text-3xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-4xl rh-desktop:text-[2.625rem]";
const modeCopy = "space-y-4 pt-5 text-[0.95rem] leading-[1.7] text-(color:--rh-body) rh-desktop:text-[1.0625rem]";
const practiceTitle = "font-serif text-2xl font-medium leading-[1.1] tracking-[-0.045em] rh-desktop:text-[1.75rem]";
const practiceCopy = "text-base leading-[1.7] text-(color:--rh-body) rh-desktop:text-lg";

// Lazy images use their measured slot when supported. The fallbacks reflect the padded grid.
const forestSizes = "auto, (min-width: 80rem) min(41.5rem, calc(50vw - 2rem)), (min-width: 48rem) min(36rem, calc(50vw - 2rem)), (min-width: 40rem) calc(100vw - 4rem), calc(100vw - 2.5rem)";

export default function ForestSections() {
  return (
    <>
      <section id="gameplay" aria-labelledby="gameplay-title" className="bg-(color:--rh-page) px-5 py-16 text-(color:--rh-ink) sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl rh-desktop:max-w-[83rem]">
          <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 rh-desktop:max-w-[55rem]">
            <p className={`${eyebrow} text-(color:--rh-forest-label)`}>Two ways to find your rhythm</p>
            <h2 id="gameplay-title" className={sectionTitle}>A brighter world. A stronger you.</h2>
            <p className={`mx-auto mt-5 max-w-2xl rh-desktop:max-w-[48rem] ${practiceCopy}`}>
              Whether making a new friend or weathering a difficult moment, humming is the heart of every adventure.
            </p>
          </header>

          <div className="grid gap-7 sm:gap-10">
            <article className="grid overflow-hidden rounded-3xl bg-(color:--rh-forest) md:grid-cols-2">
              <div className="relative isolate flex aspect-[4/3] items-center justify-center gap-3 overflow-hidden md:aspect-auto md:min-h-[26.875rem] rh-desktop:min-h-[30rem]">
                <Image src={`${art}/forest-light.webp`} alt="" fill sizes={forestSizes} className="-z-10 object-cover" />
                <Image src={`${art}/bunny.webp`} alt="A friendly woodland rabbit" width={258} height={403} sizes="auto, (min-width: 80rem) 11.5rem, (min-width: 48rem) 10rem, min(10rem, 31vw)" className="h-auto w-[31%] max-w-40 translate-y-3 -rotate-3 rh-desktop:max-w-[11.5rem]" />
                <Image src={`${art}/deer.webp`} alt="A young spotted deer" width={313} height={381} sizes="auto, (min-width: 80rem) 13.875rem, (min-width: 48rem) 12rem, min(12rem, 37vw)" className="h-auto w-[37%] max-w-48 -translate-y-3 rotate-6 rh-desktop:max-w-[13.875rem]" />
                <span className="absolute bottom-5 max-w-[90%] rounded-full bg-(color:--rh-page)/95 px-4 py-2 text-center font-serif text-sm italic text-(color:--rh-ink)">A little kindness lights the way</span>
              </div>
              <div className="self-center p-6 sm:p-9 lg:p-12">
                <p className={`${eyebrow} text-(color:--rh-forest-label)`}>01 / Explore &amp; connect</p>
                <h3 className={modeTitle}>Enchanted Forest</h3>
                <div className={modeCopy}>
                  <p> Venture out from your cozy woodland hut and meet creatures who feel a little scared. Listen to their humming patterns, then use your voice to match their rhythm. </p>
                  <p> With each new friendship, the creatures settle, the forest brightens, and your companions follow you home. Release them back into the wild and you’ll meet them again, bringing a little more light to your next adventure.</p>
                </div>
                <p className="mt-6 border-t border-(color:--rh-forest-line)/30 pt-5 flex items-start gap-4 font-serif text-lg italic"><span aria-hidden="true" className="text-3xl text-(color:--rh-music)">♡</span>Care for your inner world by caring for the world around you.</p>
              </div>
            </article>

            <article className="grid overflow-hidden rounded-3xl bg-(color:--rh-storm) text-(color:--rh-storm-ink) md:grid-cols-2">
              <div className="relative isolate aspect-[4/3] overflow-hidden md:order-2 md:aspect-auto md:min-h-[26.875rem] rh-desktop:min-h-[30rem]">
                <Image src={`${art}/forest-dark.webp`} alt="" fill sizes={forestSizes} className="-z-10 object-cover" />
                <div className="absolute inset-x-[10%] top-[7%] bottom-[7%]">
                  <Image src={`${art}/stone-golem.webp`} alt="A moss-covered stone golem" fill sizes="auto, (min-width: 80rem) min(33.2rem, calc(40vw - 1.6rem)), (min-width: 48rem) min(28.8rem, calc(40vw - 1.6rem)), 80vw" className="object-contain object-bottom drop-shadow-md" />
                </div>
                <span className="absolute bottom-5 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-full border border-white/25 bg-[#24173a]/55 px-4 py-2 text-center text-xs text-white">60 seconds • One breath at a time</span>
              </div>
              <div className="self-center p-6 sm:p-9 lg:p-12">
                <p className={`${eyebrow} text-(color:--rh-storm-label)`}>02 / Breathe &amp; endure</p>
                <h3 className={modeTitle}>Weather the storm</h3>
                <div className={modeCopy}>
                  <p> Sometimes, even your home in the forest comes under attack. In Combat mode, approaching stone golems represent moments of acute stress, anxiety, or anger. </p>
                  <p> Use your hum to cast attacking and defensive spells. You don’t need to defeat every golem: simply endure for 60 seconds until the wave passes. </p>
                </div>
                <p className="mt-6 border-t border-(color:--rh-storm-line)/30 pt-5 flex items-start gap-4 font-serif text-lg italic"><span aria-hidden="true" className="text-3xl text-(color:--rh-music)">✧</span>A chance to practice meeting big feelings with a steady breath.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="intervention" aria-labelledby="intervention-title" className="mt-5 rounded-t-[50%_35px] bg-(color:--rh-practice) px-5 py-16 text-(color:--rh-ink) sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl rh-desktop:max-w-[83rem]">
          <header className="mx-auto max-w-3xl text-center rh-desktop:max-w-[55rem]">
            <p className={`${eyebrow} text-(color:--rh-forest-label)`}>The practice behind the magic</p>
            <h2 id="intervention-title" className={sectionTitle}>Built around breath.<br />Brought to life through play.</h2>
            <p className={`mx-auto mt-5 max-w-2xl ${practiceCopy}`}>RhytHUM’s design draws on research into sustained exhalation and humming. These practices are woven into the gameplay itself.</p>
          </header>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 sm:gap-12 rh-desktop:max-w-[74rem]">
            <article className="sm:px-4">
              <span aria-hidden="true" className="mb-6 grid size-14 place-items-center rounded-full bg-(color:--rh-icon-bg) text-[2rem] leading-none text-(color:--rh-music) rh-desktop:size-16">≈</span>
              <p className={`${eyebrow} mb-3 text-(color:--rh-forest-label)`}>Slow the breath</p>
              <h3 className={practiceTitle}>Sustained exhalation</h3>
              <p className={`mt-3 ${practiceCopy}`}>Longer out-breaths engage parasympathetic processes involved in settling the body. RhytHUM uses sustained hums to bring this breathing practice into play, drawing on research into heart rate variability (HRV) and emotional regulation.</p>
            </article>
            <article className="sm:px-4">
              <span aria-hidden="true" className="mb-6 grid size-14 place-items-center rounded-full bg-(color:--rh-icon-bg) text-[2rem] leading-none text-(color:--rh-music) rh-desktop:size-16">♫</span>
              <p className={`${eyebrow} mb-3 text-(color:--rh-forest-label)`}>Find your hum</p>
              <h3 className={practiceTitle}>Humming &amp; the body</h3>
              <p className={`mt-3 ${practiceCopy}`}> Humming has been studied for its effects on nasal nitric oxide, which increases bloodflow and oxygen uptake. This research is a second foundation for RhytHUM’s approach, alongside the sustained exhalations naturally involved in humming. </p>
            </article>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 rounded-[22px] bg-(color:--rh-page)/70 p-6 sm:grid-cols-[1.5fr_1fr] sm:items-center sm:gap-8 sm:p-10 rh-desktop:max-w-[74rem]">
            <div>
              <p className={`${eyebrow} mb-3 text-(color:--rh-forest-label)`}>Practice is part of progress</p>
              <h3 className={practiceTitle}>The mechanic is the intervention.</h3>
              <p className={`mt-2 max-w-3xl rh-desktop:max-w-[55rem] ${practiceCopy}`}>In the forest, authored humming patterns invite players to sustain their breath to befriend animals. In combat, enemy sequences shape the duration of each hum: three enemies requiring one second each can invite a three-second humming spell.
</p>

<p  className={`mt-2 max-w-3xl rh-desktop:max-w-[55rem] ${practiceCopy}`}>
Progress is built around engaging with the practice, so breathing and humming become part of the adventure.

</p>
            </div>
            <div aria-hidden="true" className="flex min-h-44 flex-col items-center justify-center gap-5">
              <div className="flex h-28 items-center gap-2">
                {[25, 55, 80, 55, 105, 80, 25, 55, 80].map((height, index) => (
                  <span key={index} style={{ height }} className="w-2 rounded-full bg-(color:--rh-music) even:bg-(color:--rh-wind)" />
                ))}
              </div>
              <small className="font-serif text-base italic text-(color:--rh-secondary)">Breathe in. Hum out.</small>
            </div>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-(color:--rh-forest-label) rh-desktop:max-w-[48rem] rh-desktop:text-base">
            Research informs the game’s design; it does not establish the effectiveness of RhytHUM itself.
          </p>
        </div>
      </section>
    </>
  );
}
