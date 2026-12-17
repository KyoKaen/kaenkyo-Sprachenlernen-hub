// chapters/chapter73.js

window.chapter73 = {
    title: "Es ist schön, ein Fest zu feiern.",
    level: "B1",
    pages: {
        "172": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 73</span> Es ist schön, ein Fest zu feiern.</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--brand-plum);">Infinitiv mit zu (S. 172)</div>
                </div>

                <div style="background:#fce4ec; border-left:4px solid #e91e63; padding:14px 18px; border-radius:4px; line-height:1.9;">
                    <p>Es ist schön, <strong>ein Fest zu feiern</strong>.</p>
                    <p>Ich habe Lust, <strong>ein Fest zu feiern</strong>.</p>
                    <p>Ich freue mich, <strong>ein Fest zu feiern</strong>.</p>
                </div>

                <h3 style="margin-top:25px; color:var(--brand-plum);">Der Infinitiv mit zu kommt nach:</h3>
                <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); margin-top:14px;">
                    <div class="matrix-card">
                        <h4>1. es ist / ich finde es + Adjektiv</h4>
                        <p>Es ist wunderbar, ...</p>
                        <p>Es ist nicht schlecht, ...</p>
                        <p>Es ist gefährlich, ...</p>
                        <p>Ich finde es gut, ...</p>
                    </div>
                    <div class="matrix-card">
                        <h4>2. abstrakten Nomen</h4>
                        <p>Es ist mein Traum, ...</p>
                        <p>Ich habe keine Zeit, ...</p>
                        <p>Ich habe die Chance, ...</p>
                        <p>Es gibt Probleme, ...</p>
                        <p>Es macht mir Angst, ...</p>
                    </div>
                    <div class="matrix-card">
                        <h4>3. Verben, nach denen noch ein Verb kommen kann</h4>
                        <p>Ich hoffe, ... / Ich versuche, ...</p>
                        <p>Ich fange an, ... / Ich beginne, ...</p>
                        <p>Ich höre auf, ...</p>
                        <p>Ich rate dir, ... / Ich empfehle dir, ...</p>
                        <p>Ich schlage dir vor, ...</p>
                    </div>
                </div>

                <h3 style="margin-top:25px; color:var(--brand-plum);">Position von zu</h3>
                <div class="conceptual-matrix" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); margin-top:14px;">
                    <div class="matrix-card">
                        <h4>Ein Verb</h4>
                        <p>Ich fange an <strong>zu kochen</strong>.</p>
                    </div>
                    <div class="matrix-card">
                        <h4>Trennbare Verben</h4>
                        <p>Ich habe oft versucht, dich <strong>an<span style="color:var(--brand-orange);">zu</span>rufen</strong>.</p>
                    </div>
                    <div class="matrix-card">
                        <h4>Zwei Verben</h4>
                        <p>Es ist gut, oft <strong>spazieren zu gehen</strong>.</p>
                    </div>
                    <div class="matrix-card">
                        <h4>Mit Modalverb</h4>
                        <p>Es ist schön, viel Urlaub <strong>machen zu können</strong>.</p>
                    </div>
                </div>
                <p style="margin-top:14px;">Der Infinitiv mit <strong>zu</strong> steht am Ende. <strong>Zu</strong> steht direkt vor dem letzten Infinitiv, bei trennbaren Verben zwischen Präfix und Verbstamm.</p>

                <div class="matrix-card" style="margin-top:20px; background:#eef5ff;">
                    <h4>Infinitiv mit zu oder dass?</h4>
                    <p>Eine Infinitivgruppe hat kein eigenes Subjekt. Wer handelt, ergibt sich aus dem Hauptsatz.</p>
                    <p style="margin-top:8px;">Ich hoffe, <strong>pünktlich zu kommen</strong>. &rarr; Ich komme.</p>
                    <p>Ich hoffe, <strong>dass er pünktlich kommt</strong>. &rarr; Er kommt.</p>
                    <p style="margin-top:8px;">Bei <em>ich hoffe</em> benutzt man für dieselbe Person den Infinitiv mit <strong>zu</strong>, für eine andere Person einen <strong>dass</strong>-Satz.</p>
                    <p style="margin-top:8px; color:var(--text-muted);">Bei Verben wie <em>raten</em> kann sich die Infinitivgruppe auf das Objekt beziehen: Ich rate <strong>dir</strong>, früher zu kommen. &rarr; Du kommst.</p>
                </div>

                <section aria-labelledby="c73-ex1-title">
                    <h3 class="exercise-headline" id="c73-ex1-title"><strong>1</strong> Was passt? Kombinieren Sie.</h3>
                    <div class="options-bank-box" style="margin-left:0; display:block;">
                        A &nbsp; in diesem Sommer in die USA zu reisen.<br>
                        B &nbsp; drei Kilogramm abzunehmen.<br>
                        C &nbsp; auf dem Dach spazieren zu gehen.<br>
                        D &nbsp; zu verlieren.
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        ${["Ich versuche,", "Es ist nicht schön,", "Ich habe die Chance,", "Ich finde es gefährlich,"].map((sentence, index) => `
                            <p><label>${index + 1} &nbsp; ${sentence}
                                <select class="inline-blank" aria-label="Übung 1, Satz ${index + 1}" style="width:70px; max-width:100%;">
                                    <option value="">–</option><option value="A">A</option><option value="B">B</option><option value="C">C</option><option value="D">D</option>
                                </select>
                            </label></p>
                        `).join("")}
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                    <a href="#page-173" class="nav-btn">Weiter zu Übungen S. 173 &rarr;</a>
                </div>
            </div>
        `,
        "173": `
            <div class="page-render-container" style="padding:clamp(16px,4vw,40px); overflow-wrap:anywhere;" spellcheck="false">
                <div class="page-header-meta" style="flex-wrap:wrap; gap:8px;">
                    <div class="page-title-main"><span>B1 | 73</span> Übungen</div>
                    <div style="font-weight:bold; font-size:1.1rem; color:var(--exercise-blue);">Infinitiv mit zu (S. 173)</div>
                </div>

                <section aria-labelledby="c73-ex2-title">
                    <h3 class="exercise-headline" id="c73-ex2-title"><strong>2</strong> Ergänzen Sie die Satzanfänge und schreiben Sie Sätze mit Infinitiv mit zu.</h3>
                    ${[
                        { beginning: "Es macht Spaß, ...", prompts: ["tanzen", "in einen Club gehen", "mit Leuten sprechen", "Tennis spielen"] },
                        { beginning: "Ich habe Probleme, ...", prompts: ["um 5.00 Uhr aufstehen", "in der Firma anrufen", "mit dem Rauchen aufhören"] },
                        { beginning: "Es ist schön, ...", prompts: ["sonntags nicht arbeiten müssen", "lange schlafen können", "spazieren gehen"] },
                        { beginning: "Ich hoffe, ...", prompts: ["meine Freunde treffen", "am Abend eine Serie sehen", "besser Deutsch sprechen", "heute einkaufen können", "pünktlich ankommen", "mein Auto verkaufen"] }
                    ].map(({ beginning, prompts }, group) => `
                        <div class="matrix-card" style="margin-bottom:16px;">
                            <h4>${group + 1} &nbsp; ${beginning}</h4>
                            ${prompts.map((prompt, index) => `
                                <label style="display:block; margin-top:12px;">${prompt}
                                    <input type="text" class="full-width-blank" aria-label="Übung 2, Gruppe ${group + 1}, Satz ${index + 1}" style="max-width:100%;">
                                </label>
                            `).join("")}
                        </div>
                    `).join("")}
                </section>

                <section aria-labelledby="c73-ex3-title">
                    <h3 class="exercise-headline" id="c73-ex3-title"><strong>3</strong> Schreiben Sie die Sätze mit Infinitiv mit zu.</h3>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            "Ich habe keine Chance, &bull; werden &bull; Millionär &bull; .",
                            "Ich versuche, &bull; freundlich &bull; sein &bull; zu allen Leuten &bull; .",
                            "Ich vergesse immer, &bull; mitnehmen &bull; einen Schirm &bull; .",
                            "Es ist gefährlich, &bull; gehen &bull; spazieren &bull; nachts im Park &bull; .",
                            "Mein Freund hat nie Zeit, &bull; mit mir &bull; gehen &bull; ins Café &bull; ."
                        ].map((prompt, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 1} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 3, Satz ${index + 1}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c73-ex4-title">
                    <h3 class="exercise-headline" id="c73-ex4-title"><strong>4</strong> Wie kann man das noch sagen?</h3>
                    <p style="margin-bottom:14px;">Formulieren Sie die unterstrichenen Satzteile mit den Ausdrücken um.</p>
                    <div class="options-bank-box" style="margin-left:0; display:block;">Lust haben &bull; es macht Spaß &bull; vorhaben &bull; Probleme haben &bull; <s>Angst haben</s> &bull; Zeit haben</div>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">
                        <p>1 &nbsp; Ich fahre im Zentrum nicht mit dem Fahrrad, <u>das ist zu gefährlich</u>.</p>
                        <p>Ich habe Angst, mit dem Fahrrad ins Zentrum zu fahren. (Beispiel)</p>
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            "Ich <u>möchte</u> jetzt <u>gerne</u> ins Schwimmbad gehen.",
                            "Ich spiele <u>sehr gerne</u> Volleyball.",
                            "Er <u>kann nicht gut</u> Tango tanzen.",
                            "<u>Unser Plan:</u> Morgen ins Kino gehen.",
                            "Ich <u>habe nichts zu tun</u>. Ich besuche meine Nachbarn."
                        ].map((prompt, index) => `
                            <label style="display:block; margin-bottom:14px;">${index + 2} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 4, Satz ${index + 2}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c73-ex5-title">
                    <h3 class="exercise-headline" id="c73-ex5-title"><strong>5</strong> Wo fehlt zu? Ergänzen Sie zu (wenn nötig).</h3>
                    <p style="margin-bottom:14px;">Wählen Sie für jede Variante <strong>zu</strong> oder <strong>kein zu</strong>.</p>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem; line-height:2.5;">
                        ${[
                            { number: "1a", before: "Ich empfehle dir", after: "dieses Restaurant." },
                            { number: "1b", before: "Ich empfehle dir, in dieses Restaurant", after: "gehen." },
                            { number: "2a", before: "Er beginnt jetzt, einen Kurs", after: "machen." },
                            { number: "2b", before: "Er beginnt jetzt", after: "mit dem Kurs." },
                            { number: "3a", before: "Wir versuchen immer", after: "neue Gerichte." },
                            { number: "3b", before: "Wir versuchen immer, neue Gerichte", after: "kochen." },
                            { number: "4a", before: "Es gibt Probleme", after: "mit der neuen Wohnung." },
                            { number: "4b", before: "Es gibt Probleme, eine neue Wohnung", after: "finden." },
                            { number: "5a", before: "Ich habe keine Zeit, heute zu dir", after: "kommen." },
                            { number: "5b", before: "Ich habe keine Zeit", after: "für dich." }
                        ].map(({ number, before, after }) => `
                            <p><label>${number} &nbsp; ${before}
                                <select class="inline-blank" aria-label="Übung 5, Satz ${number}" style="width:120px; max-width:100%;">
                                    <option value="">Bitte wählen</option><option value="zu">zu</option><option value="none">kein zu</option>
                                </select> ${after}
                            </label></p>
                        `).join("")}
                    </div>
                </section>

                <section aria-labelledby="c73-ex6-title">
                    <h3 class="exercise-headline" id="c73-ex6-title"><strong>6</strong> ELTERN UND KINDER. Infinitiv mit zu oder dass?</h3>
                    <p style="margin-bottom:14px;">Schreiben Sie Sätze. Achten Sie darauf, wer in der Ergänzung handelt.</p>
                    <div class="example-hint-tag" style="margin:0 0 14px; max-width:none;">
                        <p>1a &nbsp; Ich habe das Glück, (drei Kinder haben).</p>
                        <p>Ich habe das Glück, drei Kinder zu haben. (Beispiel)</p>
                    </div>
                    <div style="background:#fff; border:1px solid #ddd; padding:14px 18px; border-radius:6px; font-size:0.95rem;">
                        ${[
                            { number: "1b", prompt: "Ich habe das Glück, (meine drei Kinder gesund sein)." },
                            { number: "2", prompt: "Wir haben das Glück, (eine glückliche Familie sein)." },
                            { number: "3", prompt: "Wir haben den Traum, (unsere Kinder berühmt und reich werden)." },
                            { number: "4", prompt: "Meine Nachbarin hat keine Zeit, (sich um ihre Kinder kümmern)." },
                            { number: "5", prompt: "Ich schlage ihr vor, (ihre kleine Tochter morgen zu mir kommen)." },
                            { number: "6", prompt: "Hier hat sie die Chance, (in Ruhe ihre Hausaufgaben machen)." },
                            { number: "7", prompt: "Ich hoffe, (ihr bei den Hausaufgaben helfen können)." },
                            { number: "8", prompt: "Ich hoffe, (meine Nachbarin bald weniger arbeiten müssen)." }
                        ].map(({ number, prompt }) => `
                            <label style="display:block; margin-bottom:14px;">${number} &nbsp; ${prompt}
                                <input type="text" class="full-width-blank" aria-label="Übung 6, Satz ${number}" style="max-width:100%;">
                            </label>
                        `).join("")}
                    </div>
                </section>

                <div class="page-navigation-footer" style="flex-wrap:wrap; gap:12px;">
                    <a href="#page-172" class="nav-btn">&larr; Zurück zu S. 172</a>
                    <a href="#inhalt" class="nav-btn">Zum Inhalt</a>
                </div>
            </div>
        `
    }
};
