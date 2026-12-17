// chapters/chapter67.js

window.chapter67 = {
    title: "Stehen/stellen, sitzen/setzen, liegen/legen und hängen",
    level: "B1",
    pages: {
        "156": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 67</span> Stehen/stellen, sitzen/setzen, liegen/legen und hängen</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--brand-plum);">Positions- und Direktionsverben (S. 156)</div>
                </div>

                <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));">
                    <div class="matrix-card">
                        <h4>Wo? &ndash; Position</h4>
                        <p><strong>stehen</strong> &ndash; stand, gestanden</p>
                        <p><strong>sitzen</strong> &ndash; saß, gesessen</p>
                        <p><strong>liegen</strong> &ndash; lag, gelegen</p>
                        <p><strong>hängen</strong> &ndash; hing, gehangen</p>
                        <p style="margin-top:12px;">Diese Verben sind <strong>unregelmäßig</strong>.</p>
                        <p style="margin-top:8px;">Sie stehen oft mit <em>in, an, auf, über, unter, vor, hinter, neben, zwischen</em> + <strong>Dativ</strong> und mit <em>bei</em> + <strong>Dativ</strong>.</p>
                        <p style="margin-top:8px;">Die Vase <strong>steht auf dem Tisch</strong>.</p>
                    </div>
                    <div class="matrix-card">
                        <h4>Wohin? &ndash; Direktion/Aktion</h4>
                        <p><strong>(sich) stellen</strong> &ndash; stellte, gestellt</p>
                        <p><strong>(sich) setzen</strong> &ndash; setzte, gesetzt</p>
                        <p><strong>(sich) legen</strong> &ndash; legte, gelegt</p>
                        <p><strong>hängen</strong> &ndash; hängte, gehängt</p>
                        <p style="margin-top:12px;">Diese Verben sind <strong>regelmäßig</strong>.</p>
                        <p style="margin-top:8px;">Sie stehen oft mit <em>in, an, auf, über, unter, vor, hinter, neben, zwischen</em> + <strong>Akkusativ</strong>. Nach <em>zu</em> steht dagegen immer <strong>Dativ</strong>.</p>
                        <p style="margin-top:8px;">Sie haben ein Akkusativobjekt: Ich <strong>stelle die Vase auf den Tisch</strong>. Auch reflexiv: Ich <strong>setze mich</strong> auf den Stuhl.</p>
                    </div>
                </div>

                <section aria-labelledby="c67-ex1-title">
                    <h3 class="exercise-headline" id="c67-ex1-title"><strong>1</strong> POSITIONEN. Was liegt? Was steht? Was sitzt? Was hängt?</h3>
                    <p style="margin-bottom:14px;">Schreiben Sie zu jedem Bild einen Satz wie im Beispiel.</p>
                    <div id="c67-position-pictures" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); gap:18px;">
                        ${[
                            { number: 1, noun: "das Buch", alt: "Ein aufrechtes Buch auf einem Tisch.", crop: [450, 2610, 500, 260] },
                            { number: 2, noun: "das Buch", alt: "Ein flach auf einem Tisch platziertes Buch.", crop: [430, 3040, 520, 270] },
                            { number: 3, noun: "der Schuh", alt: "Ein Schuh mit der Sohle auf dem Boden.", crop: [440, 3470, 520, 230] },
                            { number: 4, noun: "der Schuh", alt: "Ein auf die Seite gekippter Schuh.", crop: [1230, 2630, 500, 300] },
                            { number: 5, noun: "der Hund", alt: "Ein Hund auf allen vier Pfoten.", crop: [1230, 3060, 500, 350] },
                            { number: 6, noun: "der Hund", alt: "Ein Hund mit dem Hinterteil auf dem Boden.", crop: [1230, 3520, 500, 350] },
                            { number: 7, noun: "die Handtasche", alt: "Eine aufrechte Handtasche auf einem Stuhl.", crop: [2160, 2630, 500, 350] },
                            { number: 8, noun: "die Handtasche", alt: "Eine flach auf der Sitzfläche platzierte Handtasche.", crop: [2160, 3100, 500, 350] },
                            { number: 9, noun: "die Handtasche", alt: "Eine Handtasche mit dem Henkel an der Stuhllehne.", crop: [2160, 3560, 500, 350] }
                        ].map(({ number, noun, alt, crop: [x, y, width, height] }) => `
                            <figure style="border:1px solid #ddd; border-radius:6px; padding:12px; min-width:0;">
                                <div style="position:relative; overflow:hidden; aspect-ratio:${width}/${height};">
                                    <img src="pictures/chapter67-p156.jpg" alt="${alt}" width="3023" height="4031" style="position:absolute; width:${3023 / width * 100}%; max-width:none; height:auto; left:${-x / width * 100}%; top:${-y / height * 100}%;">
                                </div>
                                <figcaption style="margin-top:12px;">
                                    ${number === 1
                                        ? '<div class="example-hint-tag" style="margin:0; max-width:none;">1 &nbsp; Das Buch steht. (Beispiel)</div>'
                                        : `<label>${number} &nbsp; ${noun}<input type="text" class="full-width-blank" aria-label="Übung 1, Bild ${number}: ${noun}" style="max-width:100%;"></label>`}
                                </figcaption>
                            </figure>
                        `).join("")}
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                    <a href="#page-157" class="nav-btn">Weiter zu Übungen S. 157 &rarr;</a>
                </div>
            </div>
        `,
        "157": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 67</span> Übungen</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--exercise-blue);">Positions- und Direktionsverben (S. 157)</div>
                </div>

                <section aria-labelledby="c67-ex2-title">
                    <h3 class="exercise-headline" id="c67-ex2-title"><strong>2</strong> Was ist falsch? Position oder Direktion?</h3>
                    <p style="margin-bottom:14px;">Wählen Sie die richtige Form und kreuzen Sie dann Position oder Direktion an.</p>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">1 &nbsp; Die Blumen stehen <strong>auf dem Tisch</strong>. &rarr; <strong>Position</strong> (Beispiel)</div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px;">
                        ${[
                            { number: 2, sentence: "Sie stellt das Auto", options: ["vor der Garage", "vor die Garage"] },
                            { number: 3, sentence: "Die Mutter legt das Baby", options: ["im Bett", "ins Bett"] },
                            { number: 4, sentence: "Die Oma liegt gemütlich", options: ["auf dem Sofa", "auf das Sofa"] },
                            { number: 5, sentence: "Wir sitzen gemütlich", options: ["am Tisch", "an den Tisch"] },
                            { number: 6, sentence: "Sie setzt sich", options: ["neben dem Freund", "neben den Freund"] },
                            { number: 7, sentence: "Der Mantel hängt", options: ["an der Garderobe", "an die Garderobe"] },
                            { number: 8, sentence: "Wir hängen die Lampe", options: ["über dem Tisch", "über den Tisch"] }
                        ].map(({ number, sentence, options }) => `
                            <div style="padding:12px 0; border-bottom:1px solid var(--border-color); line-height:2.2;">
                                <p>${number} &nbsp; ${sentence}
                                    <select class="inline-blank" aria-label="Übung 2, Nummer ${number}: richtige Form" style="width:200px; max-width:100%;">
                                        <option value="">Bitte wählen</option>
                                        ${options.map(option => `<option value="${option}">${option}</option>`).join("")}
                                    </select>.
                                </p>
                                <div role="group" aria-label="Übung 2, Nummer ${number}: Position oder Direktion" style="display:flex; flex-wrap:wrap; gap:8px 20px;">
                                    <label><input type="radio" name="c67-ex2-${number}" value="position"> Position</label>
                                    <label><input type="radio" name="c67-ex2-${number}" value="direktion"> Direktion</label>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c67-ex3-title">
                    <h3 class="exercise-headline" id="c67-ex3-title"><strong>3</strong> Ergänzen Sie das passende Verb.</h3>
                    <div class="options-bank-box" style="margin-left:0; display:block;">stell &bull; stehe &bull; stehen &bull; stellen &bull; liegt &bull; sitzen &bull; liegen &bull; lege &bull; liegt &bull; setzen</div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        <p>1 &nbsp; <input type="text" class="inline-blank" aria-label="Übung 3, Satz 1, Lücke 1" style="max-width:100%;"> doch das Buch ins Regal! Warum <input type="text" class="inline-blank" aria-label="Übung 3, Satz 1, Lücke 2" style="max-width:100%;"> es hier auf dem Esstisch?</p>
                        <p>2 &nbsp; Sie können sich auf meinen Platz <input type="text" class="inline-blank" aria-label="Übung 3, Satz 2, Lücke 1" style="max-width:100%;">. Im Bus <input type="text" class="inline-blank" aria-label="Übung 3, Satz 2, Lücke 2" style="max-width:100%;"> ich lieber.</p>
                        <p>3 &nbsp; Ich <input type="text" class="inline-blank" aria-label="Übung 3, Satz 3, Lücke 1" style="max-width:100%;"> doch meine Brille immer auf den Tisch. Warum <input type="text" class="inline-blank" aria-label="Übung 3, Satz 3, Lücke 2" style="max-width:100%;"> sie da jetzt nicht?</p>
                        <p>4 &nbsp; Wenn du krank bist, solltest du im Bett <input type="text" class="inline-blank" aria-label="Übung 3, Satz 4, Lücke 1" style="max-width:100%;"> und nicht auf dem Sportplatz <input type="text" class="inline-blank" aria-label="Übung 3, Satz 4, Lücke 2" style="max-width:100%;">.</p>
                        <p>5 &nbsp; Komm, wir <input type="text" class="inline-blank" aria-label="Übung 3, Satz 5, Lücke 1" style="max-width:100%;"> den Fernseher hier neben den Schrank. Wenn wir auf dem Sofa <input type="text" class="inline-blank" aria-label="Übung 3, Satz 5, Lücke 2" style="max-width:100%;">, können wir gut sehen.</p>
                    </div>
                </section>

                <section aria-labelledby="c67-ex4-title">
                    <h3 class="exercise-headline" id="c67-ex4-title"><strong>4</strong> Was ist falsch? Wählen Sie die richtige Verbform.</h3>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        ${[
                            { sentence: "Sie hat die Kleider auf das Bett", options: ["gelegen", "gelegt"] },
                            { sentence: "Dann hat sie die Blusen an den Schrank", options: ["gehängt", "gehangen"] },
                            { sentence: "Ein Koffer hat auf dem Boden", options: ["gestellt", "gestanden"] },
                            { sentence: "Sie hat sich auf das Bett", options: ["gesetzt", "gesessen"] },
                            { sentence: "Ihr Mann hat neben ihr auf dem Stuhl", options: ["gesetzt", "gesessen"] },
                            { sentence: "Neben ihm hat ein Strauß Blumen auf dem Boden", options: ["gelegt", "gelegen"] },
                            { sentence: "Sein Foto hat noch über dem Bett", options: ["gehängt", "gehangen"] }
                        ].map(({ sentence, options }, index) => `
                            <p><label>${index + 1} &nbsp; ${sentence}
                                <select class="inline-blank" aria-label="Übung 4, Satz ${index + 1}" style="max-width:100%;">
                                    <option value="">Bitte wählen</option>
                                    ${options.map(option => `<option value="${option}">${option}</option>`).join("")}
                                </select>.
                            </label></p>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c67-ex5-title">
                    <h3 class="exercise-headline" id="c67-ex5-title"><strong>5</strong> Ergänzen Sie die Verben im Präsens oder Perfekt und die Artikel (wenn nötig).</h3>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        <p>1 &nbsp; Wo <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 1: Verb in der Frage" style="max-width:100%;"> dein Fahrrad?<br>
                            Ich habe es vor <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 1: Artikel" style="width:65px; max-width:100%;"> Schule <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 1: Partizip" style="max-width:100%;">.</p>
                        <p>2 &nbsp; Wohin hast du das Papier <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 2: Partizip" style="max-width:100%;">?<br>
                            Da <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 2: Verb in der Antwort" style="max-width:100%;"> es doch auf <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 2: Artikel" style="width:65px; max-width:100%;"> Tisch.</p>
                        <p>3 &nbsp; Wo <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 3: Verb in der Frage" style="max-width:100%;"> die Gläser?<br>
                            Ich habe sie in <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 3: Artikel" style="width:65px; max-width:100%;"> Schrank <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 3: Partizip" style="max-width:100%;">.</p>
                        <p>4 &nbsp; Wohin <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 4: Verb in der Frage" style="max-width:100%;"> du dich gerne im Kino?<br>
                            Ich <input type="text" class="inline-blank" aria-label="Übung 5, Nummer 4: Verb in der Antwort" style="max-width:100%;"> am liebsten ganz hinten.</p>
                    </div>
                </section>

                <section aria-labelledby="c67-ex6-title">
                    <h3 class="exercise-headline" id="c67-ex6-title"><strong>6</strong> Welches Verb passt? Ergänzen Sie die Tabelle.</h3>
                    <p style="margin-bottom:14px;">Ordnen Sie die Ausdrücke den Verben zu.</p>
                    <div class="options-bank-box" style="margin-left:0; display:block;">
                        der Teller im Schrank &bull; <s>die Tasse auf dem Tisch</s> &bull; der Stift auf dem Tisch &bull; die Blumen in der Vase &bull;
                        das Kissen auf dem Bett &bull; die Brille auf der Nase &bull; das Buch im Regal &bull; die Kirche im Zentrum &bull;
                        der Vogel auf dem Baum &bull; der Schrank im Zimmer &bull; das Messer auf dem Tisch &bull; der Fernseher auf dem Tisch
                    </div>
                    <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));">
                        <div class="matrix-card">
                            <h4>stehen</h4>
                            <p style="font-style:italic; color:var(--exercise-blue);">Beispiel: die Tasse auf dem Tisch</p>
                            <textarea class="full-width-blank" rows="5" aria-label="Übung 6: Ausdrücke mit stehen" style="max-width:100%; resize:vertical; font-family:inherit;"></textarea>
                        </div>
                        <div class="matrix-card">
                            <h4>liegen</h4>
                            <textarea class="full-width-blank" rows="5" aria-label="Übung 6: Ausdrücke mit liegen" style="max-width:100%; resize:vertical; font-family:inherit;"></textarea>
                        </div>
                        <div class="matrix-card">
                            <h4>sitzen</h4>
                            <textarea class="full-width-blank" rows="5" aria-label="Übung 6: Ausdrücke mit sitzen" style="max-width:100%; resize:vertical; font-family:inherit;"></textarea>
                        </div>
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#page-156" class="nav-btn">&larr; Zurück zu S. 156</a>
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                </div>
            </div>
        `
    }
};
