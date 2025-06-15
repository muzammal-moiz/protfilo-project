const upperset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerset = "abcdefghijklmnopqrstuvwxyz";
const Numbers = "1234567890";
const symbols = "~!@#$%^&*()_+><?:";


// slector
const passbox = document.getElementById("pass_box")
const totalChar = document.getElementById("total_char")
const Upperinput = document.getElementById("Upper_case")
const lowerinput = document.getElementById("lower_case")
const Numberinput = document.getElementById("Number")
const symbolinput = document.getElementById("symbols")


const getRandomData = (dataSet) => {
    return dataSet[Math.floor(Math.random() * dataSet.length)]
}

const generatepassword = (password = "") => {
    if (Upperinput.checked) {
        password += getRandomData(upperset)
    }
    if (lowerinput.checked) {
        password += getRandomData(lowerset)

    }
    if (Numberinput.checked) {
        password += getRandomData(Numbers)
    }
    if (symbolinput.checked) {
        password += getRandomData(symbols)
    }
    if (password.length < totalChar.value) {
        return generatepassword(password)
    }
    passbox.innerText = truncatepassword(password, totalChar.value);
}

function truncatepassword(str, num) {
    if (str.length > num) {
        let substr = str.substring(0, num)
        return substr;
    }
    else {
        return str;
    }
}

document.getElementById("btn").addEventListener("click", function () {
    generatepassword();
})