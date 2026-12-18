// chapters/chapter74.js

window.chapter74 = {
    title: "Ich will singen, lass mich singen!",
    level: "B1",
    pages: {
        "174": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 74</span> Ich will singen, lass mich singen!</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--brand-plum);">Infinitiv ohne zu (S. 174)</div>
                </div>

                <div style="background:#fce4ec; border-left:4px solid #e91e63; padding:14px 18px; border-radius:4px; line-height:1.9;">
                    <p>Ich <strong>möchte</strong> Sport <strong>treiben</strong>.</p>
                    <p>Ich <strong>lasse</strong> das Auto <strong>stehen</strong>.</p>
                    <p>Ich <strong>gehe schwimmen</strong>.</p>
                    <p>Ich <strong>sehe</strong> die Kinder <strong>spielen</strong>.</p>
                    <p>Ich <strong>höre</strong> die Nachbarin <strong>singen</strong>.</p>
                    <p>Und mein Mann? Er <strong>bleibt</strong> vor dem Computer <strong>sitzen</strong>.</p>
                </div>

                <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));">
                    <div class="matrix-card">
                        <h4>Nach Modalverben: kein zu</h4>
                        <p><strong>müssen, können, dürfen, möchten, sollen, wollen</strong></p>
                        <p style="margin-top:8px;">Ich will <strong>singen</strong>. Wir können <strong>kommen</strong>.</p>
                    </div>
                    <div class="matrix-card">
                        <h4>Auch ohne zu</h4>
                        <p><strong>lassen, gehen, sehen, hören, bleiben</strong></p>
                        <p style="margin-top:8px;">Lass mich <strong>singen</strong>! Ich gehe <strong>tanzen</strong>. Bleib <strong>sitzen</strong>!</p>
                    </div>
                </div>
                <div class="matrix-card" style="margin-top:20px; background:#fff8dc;">
                    <h4>Nach lernen: mit oder ohne zu</h4>
                    <p>Das Kind lernt <strong>laufen</strong>. &nbsp; Oder: Das Kind lernt <strong>zu laufen</strong>.</p>
                    <p style="margin-top:8px;">Die meisten anderen Infinitivkonstruktionen stehen mit <strong>zu</strong>: <a href="#page-172">Grammatik in Kapitel 73</a>.</p>
                </div>

                <section aria-labelledby="c74-ex1-title">
                    <h3 class="exercise-headline" id="c74-ex1-title"><strong>1</strong> Was tun die Leute? Ergänzen Sie die Verben.</h3>
                    <div class="options-bank-box" style="margin-left:0; display:block;">vorbeifahren sehen &bull; schwimmen gehen &bull; liegen bleiben &bull; spielen hören &bull; liegen lassen &bull; <s>Ski fahren gehen</s> &bull; essen gehen &bull; fahren lernen</div>
                    <div id="c74-activity-pictures" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); gap:18px;">
                        ${[
                            { number: 1, before: "Der Mann", middle: "", alt: "Ein Mann mit Skiern in einer Schneelandschaft.", crop: [480, 1940, 490, 240] },
                            { number: 2, before: "Sie", middle: "", alt: "Eine Gruppe mit Schwimmreifen am Wasser.", crop: [435, 2520, 495, 260] },
                            { number: 3, before: "Das Publikum", middle: "die Pianistin", alt: "Ein Publikum bei einem Klavierkonzert.", crop: [1080, 1980, 480, 260] },
                            { number: 4, before: "Er", middle: "im Bett", alt: "Ein Patient in einem Krankenhausbett.", crop: [1040, 2540, 480, 280] },
                            { number: 5, before: "Die Leute", middle: "das Schiff", alt: "Zwei Personen beobachten ein Schiff auf dem Wasser.", crop: [1660, 2030, 500, 270] },
                            { number: 6, before: "Das Paar", middle: "", alt: "Ein Paar betrachtet eine Speisekarte vor einem Restaurant.", crop: [1640, 2600, 500, 280] },
                            { number: 7, before: "Sie", middle: "das Buch", alt: "Ein Buch auf einer Parkbank.", crop: [2300, 2050, 450, 280] },
                            { number: 8, before: "Das Kind", middle: "Fahrrad", alt: "Ein Kind auf einem Fahrrad mit einem Erwachsenen als Hilfe.", crop: [2260, 2640, 490, 290] }
                        ].map(({ number, before, middle, alt, crop: [x, y, width, height] }) => `
                            <figure style="border:1px solid #ddd; border-radius:6px; padding:12px; min-width:0;">
                                <div style="position:relative; overflow:hidden; aspect-ratio:${width}/${height};">
                                    <img src="chapter72-74/Image%20(2).jpg" alt="${alt}" width="2912" height="4186" style="position:absolute; width:${2912 / width * 100}%; max-width:none; height:auto; left:${-x / width * 100}%; top:${-y / height * 100}%;">
                                </div>
                                <figcaption style="margin-top:12px; line-height:2.2;">
                                    ${number === 1
                                        ? '<div class="example-hint-tag" style="margin:0; max-width:none;">1 &nbsp; Der Mann geht Ski fahren. (Beispiel)</div>'
                                        : `${number} &nbsp; ${before} <input type="text" class="inline-blank" aria-label="Übung 1, Bild ${number}, Verb 1" style="width:110px; max-width:100%;"> ${middle} <input type="text" class="inline-blank" aria-label="Übung 1, Bild ${number}, Verb 2" style="width:140px; max-width:100%;">.`}
                                </figcaption>
                            </figure>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c74-ex2-title">
                    <h3 class="exercise-headline" id="c74-ex2-title"><strong>2</strong> Infinitiv mit oder ohne zu?</h3>
                    <p style="margin-bottom:14px;">Wählen Sie für jede Variante <strong>zu</strong> oder <strong>kein zu</strong>.</p>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        ${[
                            { number: "1a", before: "Es ist verboten, hier", after: "essen." },
                            { number: "1b", before: "Man darf hier nicht", after: "essen." },
                            { number: "2a", before: "Ich will heute Abend", after: "kochen." },
                            { number: "2b", before: "Ich habe Lust, heute Abend", after: "kochen." },
                            { number: "3a", before: "Er erlaubt seiner Tochter, den Film", after: "sehen." },
                            { number: "3b", before: "Er lässt seine Tochter den Film", after: "sehen." },
                            { number: "4a", before: "Wir gehen am Sonntag", after: "tanzen." },
                            { number: "4b", before: "Wir haben vor, am Sonntag tanzen", after: "gehen." },
                            { number: "5a", before: "Es ist sehr schön, ihn", after: "sehen." },
                            { number: "5b", before: "Ich sehe ihn", after: "kommen." },
                            { number: "6a", before: "Ich höre meinen Nachbarn Klavier", after: "spielen." },
                            { number: "6b", before: "Ich liebe es, ihn Klavier spielen", after: "hören." }
                        ].map(({ number, before, after }) => `
                            <p><label>${number} &nbsp; ${before}
                                <select class="inline-blank" aria-label="Übung 2, Satz ${number}" style="width:120px; max-width:100%;">
                                    <option value="">Bitte wählen</option><option value="zu">zu</option><option value="none">kein zu</option>
                                </select> ${after}
                            </label></p>
                        `).join("")}
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                    <a href="#page-175" class="nav-btn">Weiter zu Übungen S. 175 &rarr;</a>
                </div>
            </div>
        `,
        "175": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 74</span> Übungen</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--exercise-blue);">Infinitiv ohne zu (S. 175)</div>
                </div>

                <section aria-labelledby="c74-ex3-title">
                    <h3 class="exercise-headline" id="c74-ex3-title"><strong>3</strong> Ergänzen Sie die Sätze mit dem Verb sitzen und zu (wenn nötig).</h3>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        <p>1 &nbsp; Ich bin zwar älter als du, aber du musst nicht aufstehen. Bleib <input type="text" class="inline-blank" aria-label="Übung 3, Satz 1" style="max-width:100%;">!</p>
                        <p>2 &nbsp; Ich lasse dich <input type="text" class="inline-blank" aria-label="Übung 3, Satz 2" style="max-width:100%;">.</p>
                        <p>3 &nbsp; Es ist natürlich viel bequemer, <input type="text" class="inline-blank" aria-label="Übung 3, Satz 3" style="max-width:100%;"> als zu stehen.</p>
                        <p>4 &nbsp; Ich empfehle Ihnen, <input type="text" class="inline-blank" aria-label="Übung 3, Satz 4" style="max-width:100%;">.</p>
                        <p>5 &nbsp; Willst du nicht <input type="text" class="inline-blank" aria-label="Übung 3, Satz 5, Lücke 1" style="max-width:100%;"> oder kannst du nicht <input type="text" class="inline-blank" aria-label="Übung 3, Satz 5, Lücke 2" style="max-width:100%;">?</p>
                        <p>6 &nbsp; Die Bahn ist voll. Ich habe keine Möglichkeit, <input type="text" class="inline-blank" aria-label="Übung 3, Satz 6" style="max-width:100%;">.</p>
                        <p>7 &nbsp; Wenn ich an deinem Haus vorbeigehe, sehe ich dich oft auf der Terrasse <input type="text" class="inline-blank" aria-label="Übung 3, Satz 7" style="max-width:100%;">.</p>
                    </div>
                </section>

                <section aria-labelledby="c74-ex4-title">
                    <h3 class="exercise-headline" id="c74-ex4-title"><strong>4</strong> Schreiben Sie die Sätze anders.</h3>
                    <p style="margin-bottom:14px;">Benutzen Sie immer ein Verb aus dem Kasten links und rechts.</p>
                    <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); margin-bottom:14px;">
                        <div class="matrix-card"><h4>Linker Kasten</h4><s>hören</s> &bull; lassen &bull; bleiben &bull; sehen &bull; gehen &bull; hören &bull; gehen &bull; sehen &bull; liegen</div>
                        <div class="matrix-card"><h4>Rechter Kasten</h4>stehen &bull; <s>kommen</s> &bull; spielen &bull; lassen &bull; essen &bull; tanzen &bull; liegen &bull; kommen &bull; singen</div>
                    </div>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">
                        <p>1 &nbsp; Wenn meine Frau nach Hause kommt, ist sie immer sehr laut.</p>
                        <p>Ich höre meine Frau (immer nach Hause) kommen. (Beispiel)</p>
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            "Ich nehme das Auto nicht.",
                            "Wir gehen ins Restaurant.",
                            "Im Fernsehen spielt Naomi Osaka Tennis.",
                            "Sie geht in den Club.",
                            "Ich habe mein Buch in der Schule vergessen.",
                            "Meine Tochter singt ein Lied.",
                            "Heute stehe ich nicht aus dem Bett auf.",
                            "Da hinten kommt mein Freund."
                        ].map((prompt, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 2} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 4, Satz ${index + 2}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c74-ex5-title">
                    <h3 class="exercise-headline" id="c74-ex5-title"><strong>5</strong> Infinitiv mit oder ohne zu? Ergänzen Sie.</h3>
                    <p style="margin-bottom:14px;">Schreiben Sie die vollständigen Sätze. Vergessen Sie bei Infinitiv mit <strong>zu</strong> das Komma nicht!</p>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            { beginning: "Ich möchte am Wochenende immer", cue: "lange schlafen", end: "." },
                            { beginning: "Es ist immer schön", cue: "ins Kino gehen", end: "." },
                            { beginning: "Ich versuche jetzt", cue: "mit dem Rauchen aufhören", end: "." },
                            { beginning: "Wir haben keine Zeit", cue: "die Hausaufgaben machen", end: "." },
                            { beginning: "Ich sehe ihn", cue: "kommen", end: "." },
                            { beginning: "Meine Tochter bleibt", cue: "immer lange am Computer sitzen", end: "." },
                            { beginning: "Das Kind darf nicht", cue: "so viel Eis essen", end: "." },
                            { beginning: "Ich hoffe sehr", cue: "drei Kilo abnehmen können", end: "." },
                            { beginning: "Willst du", cue: "deinem Nachbarn wirklich 3000 € leihen", end: "?" },
                            { beginning: "Er hat große Angst", cue: "durch die Prüfung fallen", end: "." },
                            { beginning: "Wir lassen unseren Sohn", cue: "abends bis 22 Uhr ausgehen", end: "." }
                        ].map(({ beginning, cue, end }, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 1} &nbsp; ${beginning} ... <em>(${cue})</em>${end}
                                <input type="text" class="full-width-blank" aria-label="Übung 5, Satz ${index + 1}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#page-174" class="nav-btn">&larr; Zurück zu S. 174</a>
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                </div>
            </div>
        `
    }
};
