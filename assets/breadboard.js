"use strict";

(() => {
    const root = document.getElementById("breadboard");
    const board = root.querySelector("#board");
    const next = root.querySelector("#next");
    const choices = root.querySelectorAll("[data-answer]");
    const feedback = root.querySelector("#feedback");
    const pair = root.querySelector("#pair");
    const cases = [
        ["A2", "E2", "两个孔都在第 2 行左侧，同一片簧片把 A 到 E 连在一起。"],
        ["E2", "F2", "虽然同在第 2 行，中缝两侧各有一片簧片，互不相连。"],
        ["B2", "B3", "字母相同，行号不同。上下相邻的孔属于不同簧片。"]
    ];
    let index = 0;

    function point(name) {
        const column = "ABCDEFGHIJ".indexOf(name[0]);
        const row = Number(name[1]);
        const side = column < 5 ? 0 : 1;
        return { x: 78 + column * 35 + side * 49, y: 40 + row * 33, group: row + "-" + side };
    }

    function draw(reveal) {
        const [a, b] = cases[index];
        const probes = [point(a), point(b)];
        const same = probes[0].group === probes[1].group;
        // 图中的标记只描述孔组，不给出仪表读数。
        board.setAttribute("aria-label", "黑笔 " + a + "，红笔 " + b +
            (reveal ? (same ? "，共用一片簧片" : "，分属两片簧片") : "，请预测通断"));
        let drawing = `
            <rect x="24" y="12" width="472" height="193" rx="14" fill="#bdc9be"/>
            <rect x="24" y="7" width="472" height="192" rx="14" fill="#fffdf5" stroke="#abbcaf"/>
            <path d="M245 7h30v192h-30z" fill="#e1e5db"/>
            <path d="M245 7v192M275 7v192" stroke="#b0c1b6"/>
            <path d="M36 48h197M287 48h197" stroke="#d9ded5"/>`;
        board.setAttribute("font-size", "19");
        for (const column of "ABCDEFGHIJ") {
            const {x} = point(column + "1");
            drawing += `<text x="${x}" y="35" text-anchor="middle" fill="#526863">${column}</text>`;
        }
        for (let row = 1; row <= 4; ++row) {
            const {y} = point("A" + row);
            for (const x of [46, 474]) {
                drawing += `<text x="${x}" y="${y + 6}" text-anchor="middle" fill="#526863">${row}</text>`;
            }
            for (const first of ["A", "F"]) {
                const {x, group} = point(first + row);
                if (reveal && probes.some(p => p.group === group)) {
                    drawing += `<rect x="${x - 13}" y="${y - 12}" width="166" height="24" rx="6" fill="#eed497" stroke="#a47327" stroke-width="1.5"/>`;
                }
            }
            for (const column of "ABCDEFGHIJ") {
                const {x} = point(column + row);
                drawing += `<rect x="${x-8}" y="${y-8}" width="16" height="16" rx="3" fill="#d9ddd3"/>
                    <rect x="${x-5}" y="${y-5}" width="10" height="10" rx="2" fill="#43524f"/>`;
            }
        }
        probes.forEach(({x, y}, i) => {
            const color = i ? "#ba4028" : "#233938";
            const end = i ? 362 : 158;
            const offset = i ? 17 : -17;
            const wire = `M${x} ${y} C${x+offset*2} ${y+22},${x+offset} 215,${end} 226`;
            drawing += `<path d="${wire}" stroke="#fffdf5" stroke-width="9" fill="none"/>
                <path d="${wire}" stroke="${color}" stroke-width="5" fill="none"/>
                <circle cx="${x}" cy="${y}" r="11" fill="${color}" stroke="#fffdf5" stroke-width="2"/>
                <circle cx="${x}" cy="${y}" r="3" fill="#fffdf5"/>
                <rect x="${end-51}" y="223" width="102" height="36" rx="18" fill="${color}"/>
                <text x="${end}" y="248" font-size="19" text-anchor="middle" fill="white">${i ? "红 " + b : "黑 " + a}</text>`;
        });
        board.innerHTML = drawing;
        return same;
    }

    function ask() {
        const [a, b] = cases[index];
        root.querySelector("#step").textContent = "第 " + (index+1) + " 组 / 共 " + cases.length + " 组";
        root.querySelectorAll(".steps i").forEach((bar, i) => bar.classList.toggle("done", i <= index));
        pair.textContent = a + " 与 " + b;
        choices.forEach(choice => {
            choice.disabled = false;
            choice.removeAttribute("aria-pressed");
        });
        feedback.textContent = "假设表笔和跳线接触良好。先选答案，再看孔下的簧片。";
        next.hidden = true;
        draw(false);
    }
    choices.forEach(choice => choice.addEventListener("click", () => {
        const conducts = draw(true);
        const correct = conducts === (choice.dataset.answer === "on");
        choices.forEach(button => {
            button.disabled = true;
            button.setAttribute("aria-pressed", String(button === choice));
        });
        const lead = document.createElement("strong");
        lead.textContent = (correct ? "猜对了，" : "再看一眼，") + (conducts ? "会响。" : "不响。");
        if (!correct) lead.className = "retry";
        feedback.replaceChildren(lead, cases[index][2]);
        next.textContent = index === cases.length-1 ? "再练一次 ↺" : "下一组 →";
        next.hidden = false;
        next.focus({ preventScroll: true });
    }));
    next.addEventListener("click", () => {
        index = (index + 1) % cases.length;
        ask();
        pair.focus({ preventScroll: true });
    });
    ask();
})();
