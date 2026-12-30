"use strict";

document.querySelectorAll("[data-print]").forEach(button => {
    button.addEventListener("click", () => window.print());
});

// 只从实测表单生成文本，模拟按键不会写入测量记录。
for (const form of document.querySelectorAll("form[data-file]")) {
    const status = form.querySelector("[role=status]");
    const fallback = form.querySelector(".fallback");
    const fields = [...form.querySelectorAll("[name]")].map(input => {
        const label = input.closest("label");
        const title = label.firstChild.textContent.trim();
        const printed = document.createElement("span");
        printed.className = input.tagName === "TEXTAREA" ? "written long" : "written";
        label.append(printed);
        return { input, title, printed };
    });
    function record() {
        const rows = fields.map(({ input, title }) => {
            const value = input.value.trim() || "未记录";
            return "- **" + title + "**　" + value.replaceAll("\n", "\n  ");
        });
        return "# " + form.dataset.title + "\n\n" + rows.join("\n") + "\n";
    }

    window.addEventListener("beforeprint", () => {
        fields.forEach(({ input, printed }) => { printed.textContent = input.value; });
        form.classList.add("with-print");
    });
    form.addEventListener("input", () => {
        status.textContent = "";
        fallback.hidden = true;
    });
    form.addEventListener("submit", event => event.preventDefault());
    form.querySelector("[data-copy]").addEventListener("click", async () => {
        const text = record();
        try {
            await navigator.clipboard.writeText(text);
            fallback.hidden = true;
            status.textContent = "已复制。可以粘贴到下一次对话中。";
        } catch {
            fallback.value = text;
            fallback.hidden = false;
            fallback.focus();
            fallback.select();
            status.textContent = "浏览器未允许直接复制，请手动复制下方文字。";
        }
    });
    form.querySelector("[data-save]").addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([record()], { type: "text/markdown;charset=utf-8" }));
        link.download = form.dataset.file;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
        status.textContent = "已请求下载 " + link.download + "，请在浏览器中确认保存。";
    });
}
