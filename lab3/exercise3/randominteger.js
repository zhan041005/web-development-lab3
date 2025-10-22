// randominteger.js
function randomInt() {
    // 生成1到100之间的随机整数（包含1和100）
    // Math.random() 生成 [0,1) 之间的随机数，乘以100后范围为 [0,100)
    // 加上1后范围变为 [1,101)，再用 Math.floor() 取整得到 1-100
    return Math.floor(Math.random() * 100) + 1;
}