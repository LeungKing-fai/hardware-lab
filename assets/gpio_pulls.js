"use strict";

// 同一张图的两行分别对应松开和按下。无脚本和打印时保留完整四格图。
for (const demo of document.querySelectorAll("[data-pulls]")) {
    const controls = demo.querySelectorAll("[data-press]");
    function show(pressed) {
        demo.dataset.pressed = String(pressed);
        for (const control of controls) {
            control.setAttribute("aria-pressed", String(control.dataset.press === String(pressed)));
        }
        for (const explanation of demo.querySelectorAll("[data-reading]")) {
            explanation.hidden = explanation.dataset.reading !== String(pressed);
        }
    }
    for (const control of controls) {
        control.addEventListener("click", () => show(control.dataset.press === "true"));
    }
    show(false);
    demo.querySelector(".interactive").hidden = false;
    demo.querySelector(".static").classList.add("print-only");
}

for (const question of document.querySelectorAll("[data-answer]")) {
    const choices = question.querySelectorAll("button");
    const feedback = question.querySelector(".answer");
    for (const choice of choices) {
        choice.addEventListener("click", () => {
            for (const other of choices) {
                other.setAttribute("aria-pressed", String(other === choice));
            }
            const correct = choice.value === question.dataset.answer;
            feedback.classList.toggle("good", correct);
            feedback.textContent = (correct ? "对。 " : "再想一步。 ") + choice.dataset.hint;
        });
    }
    question.querySelector(".row").hidden = false;
    question.querySelector("details").hidden = true;
}

// 以 mV 为整数计算，边界值包含在各自的保证范围中。
for (const panel of document.querySelectorAll("[data-level-check]")) {
    const input = panel.querySelector("input");
    const output = panel.querySelector("output");
    const supply = Number(input.max);
    function readLevel() {
        const value = input.valueAsNumber;
        const volts = (value / 1000).toFixed(3) + " V";
        const level = value <= supply / 4 ? "低电平 · 读 0"
            : value >= supply * 3 / 4 ? "高电平 · 读 1" : "读 0 或 1 均有可能";
        output.value = volts + "　" + level;
        input.setAttribute("aria-valuetext", volts + "，" + level);
    }
    input.addEventListener("input", readLevel);
    readLevel();
    panel.querySelector(".level-slider").hidden = false;
    panel.querySelector(".level-tip").hidden = false;
}
