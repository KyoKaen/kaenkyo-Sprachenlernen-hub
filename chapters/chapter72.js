// chapters/chapter72.js

window.chapter72 = {
    title: "Wissen Sie, ob ...?",
    level: "B1",
    pages: {
        "170": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 72</span> Wissen Sie, ob ...?</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--brand-plum);">Indirekte Fragen (S. 170)</div>
                </div>

                <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));">
                    <div class="matrix-card">
                        <h4>Direkte Frage</h4>
                        <p>Wo <strong>ist</strong> der Bahnhof?</p>
                        <p style="margin-top:8px;"><strong>Ist</strong> es noch weit zum Bahnhof?</p>
                    </div>
                    <div class="matrix-card">
                        <h4>Indirekte Frage</h4>
                        <p>Wissen Sie, <strong>wo</strong> der Bahnhof <strong>ist</strong>?</p>
                        <p style="margin-top:8px;">Können Sie mir sagen, <strong>ob</strong> es noch weit zum Bahnhof <strong>ist</strong>?</p>
                    </div>
                </div>

                <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));">
                    <div class="matrix-card">
                        <h4>W-Fragen: Das Fragewort bleibt.</h4>
                        <p>Können Sie mir sagen, <strong>wo</strong> der Bahnhof <strong>ist</strong>?</p>
                        <p style="margin-top:8px;">Ich möchte gerne wissen, <strong>warum</strong> das Taxi nicht <strong>gekommen ist</strong>.</p>
                        <p style="margin-top:8px;">Hast du eine Idee, <strong>auf welchem Gleis</strong> der Zug heute <strong>abfährt</strong>?</p>
                    </div>
                    <div class="matrix-card">
                        <h4>Ja-/Nein-Fragen: ob</h4>
                        <p>Wissen Sie, <strong>ob</strong> es noch weit zum Bahnhof <strong>ist</strong>?</p>
                        <p style="margin-top:8px;">Ich habe keine Ahnung, <strong>ob</strong> wir den Zug noch <strong>erreichen</strong>.</p>
                    </div>
                </div>
                <div style="background:#fff8dc; border-left:4px solid var(--brand-orange); padding:14px 18px; border-radius:4px; margin-top:20px; line-height:1.9;">
                    <p>Die indirekte Frage beginnt mit einem <strong>W-Fragewort</strong> oder <strong>ob</strong>.</p>
                    <p>Sie ist ein Nebensatz: Das <strong>konjugierte Verb steht am Ende</strong>.</p>
                    <p>Mit <em>Wissen Sie, ...?</em> oder <em>Können Sie mir sagen, ...?</em> fragt man höflich.</p>
                </div>

                <section aria-labelledby="c72-ex1-title">
                    <h3 class="exercise-headline" id="c72-ex1-title"><strong>1</strong> URLAUB IM HOTEL. Schreiben Sie indirekte Fragen.</h3>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">
                        <p>1 &nbsp; Wie viel kostet ein Doppelzimmer?</p>
                        <p>Können Sie mir sagen, wie viel ein Doppelzimmer kostet? (Beispiel)</p>
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            "Liegt das Hotel zentral?",
                            "Wie viel kostet das Frühstück?",
                            "Von wann bis wann kann man frühstücken?",
                            "Gibt es einen Swimmingpool?",
                            "Wo kann ich parken?",
                            "Kann ich meinen Hund mitbringen?",
                            "Kann ich mit Kreditkarte zahlen?",
                            "Wo ist der Frühstücksraum?"
                        ].map((prompt, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 2} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 1, Frage ${index + 2}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c72-ex2-title">
                    <h3 class="exercise-headline" id="c72-ex2-title"><strong>2</strong> PARTY, PARTY. Schreiben Sie direkte Fragen.</h3>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">
                        <p>1 &nbsp; Weißt du, wann die Party beginnt?</p>
                        <p>Wann beginnt die Party? (Beispiel)</p>
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            "Hast du gehört, wie viele Gäste kommen?",
                            "Weißt du, ob Aaron auch eingeladen ist?",
                            "Hast du eine Ahnung, was es zu essen gibt?",
                            "Hast du dich schon informiert, wo die Party stattfindet?",
                            "Weißt du schon, ob du zu der Party gehst?"
                        ].map((prompt, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 2} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 2, Frage ${index + 2}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                    <a href="#page-171" class="nav-btn">Weiter zu Übungen S. 171 &rarr;</a>
                </div>
            </div>
        `,
        "171": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 72</span> Übungen</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--exercise-blue);">Indirekte Fragen (S. 171)</div>
                </div>

                <section aria-labelledby="c72-ex3-title">
                    <h3 class="exercise-headline" id="c72-ex3-title"><strong>3</strong> FRAGEN AN FRAU STERN. Schreiben Sie indirekte Fragen.</h3>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">
                        <p>1 &nbsp; Wann können wir Ihren nächsten Film sehen?</p>
                        <p>Frau Stern, darf ich Sie fragen, wann wir Ihren nächsten Film sehen können? (Beispiel)</p>
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            "Wovon handelt der Film?",
                            "Spielen Sie die Hauptrolle?",
                            "Wie lange haben Sie an dem Film gearbeitet?",
                            "Wo haben Sie den Film gedreht?",
                            "Konnten Sie Ihre Tochter zum Set mitnehmen?",
                            "Wie hat Ihnen die Zusammenarbeit mit dem Regisseur gefallen?",
                            "Werden Sie für den Oscar nominiert?",
                            "Wann fangen Sie mit dem nächsten Film an?"
                        ].map((prompt, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 2} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 3, Frage ${index + 2}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c72-ex4-title">
                    <h3 class="exercise-headline" id="c72-ex4-title"><strong>4</strong> KEINE AHNUNG. Beantworten Sie die Fragen so kurz wie möglich.</h3>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">
                        <p>1 &nbsp; Weißt du, wo die Band spielt?</p>
                        <p>Nein, ich weiß nicht, wo. (Beispiel)</p>
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            "Hast du eine Ahnung, wie lange sie spielt?",
                            "Weißt du vielleicht, wann das Konzert anfängt?",
                            "Kannst du mir sagen, wie viel der Eintritt kostet?",
                            "Hast du eine Ahnung, welche Band im Vorprogramm spielt?",
                            "Kannst du mir sagen, wie ich da hinkomme?",
                            "Weißt du vielleicht, wann der letzte Bus fährt?"
                        ].map((prompt, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 2} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 4, Antwort ${index + 2}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c72-ex5-title">
                    <h3 class="exercise-headline" id="c72-ex5-title"><strong>5</strong> Ergänzen Sie ob oder dass.</h3>
                    <div class="options-bank-box" style="margin-left:0; display:block;"><strong>ob:</strong> indirekte Frage &nbsp; &bull; &nbsp; <strong>dass:</strong> Aussage</div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        ${[
                            { before: "Weißt du,", after: "es in Deutschland Palmen gibt?" },
                            { before: "Ich habe gehört,", after: "es zum Beispiel am Bodensee Palmen gibt." },
                            { before: "Aber ich frage mich,", after: "in Deutschland auch Ananas wachsen?" },
                            { before: "Oh, ich habe auch keine Ahnung,", after: "hier Obst aus südlichen Ländern wächst." },
                            { before: "Aber ich bin sicher,", after: "es Äpfel und Birnen gibt." }
                        ].map(({ before, after }, index) => `
                            <p><label>${index + 1} &nbsp; ${before}
                                <select class="inline-blank" aria-label="Übung 5, Lücke ${index + 1}" style="width:120px; max-width:100%;">
                                    <option value="">Bitte wählen</option><option value="ob">ob</option><option value="dass">dass</option>
                                </select> ${after}
                            </label></p>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c72-ex6-title">
                    <h3 class="exercise-headline" id="c72-ex6-title"><strong>6</strong> Ergänzen Sie wenn oder ob.</h3>
                    <div class="options-bank-box" style="margin-left:0; display:block;"><strong>wenn:</strong> Bedingung oder Zeit &nbsp; &bull; &nbsp; <strong>ob:</strong> indirekte Ja-/Nein-Frage</div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        ${[
                            ["Ich bleibe zu Hause,", "es regnet. Aber keiner weiß,", "es heute noch regnet."],
                            ["Er wollte wissen,", "sie mit ins Kino kommt. Aber sie hat gesagt, dass sie nur geht,", "ihre Freundin auch mitkommt."],
                            ["", "sie dieses Mal wieder nicht zu meiner Party kommt, weiß ich nicht,", "ich sie noch einmal einlade!"],
                            ["Es ist die Frage,", "wir besser mit dem Auto oder mit dem Zug fahren. Ich würde lieber mit dem Zug fahren,", "es nicht so teuer wäre."],
                            ["Ich weiß nicht,", "er wirklich krank ist. Aber", "er krank ist, sollte er zum Arzt gehen."]
                        ].map((parts, index) => `
                            <p>${index + 1} &nbsp; ${parts.map((part, gap) => `
                                ${part}${gap < 2 ? `
                                    <select class="inline-blank" aria-label="Übung 6, Satz ${index + 1}, Lücke ${gap + 1}" style="width:120px; max-width:100%;">
                                        <option value="">Bitte wählen</option><option value="wenn">${index === 2 && gap === 0 ? "Wenn" : "wenn"}</option><option value="ob">ob</option>
                                    </select>
                                ` : ""}
                            `).join(" ")}</p>
                        `).join("")}
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#page-170" class="nav-btn">&larr; Zurück zu S. 170</a>
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                </div>
            </div>
        `
    }
};
