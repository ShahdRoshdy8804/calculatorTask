let result = document.getElementById("result");
let buttons = document.getElementsByClassName("calculator-btn");

// حلقة تربط كل زرار بحدث onclick
for (let i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function () {
        let value = this.innerText;

        // لو زرار C امسح كل شيء
        if (value === "CL") {
            result.value = "";
            return;
        }
        if (value === "DL") {
            result.value = result.value.slice(0, -1);
            return;
        }

        // لو زرار = احسب الناتج
        if (value === "=") {
            try {
                result.value = eval(result.value);
            } catch {
                result.value = "Error";
            }
            return;
        }

        // لأي زرار تاني → ضيف القيمة في الـ input
        result.value += value;
    };
}
