// Solution 1
var sum_to_n_a = function(n){
 let sum = 0
 for(let i = sum; i <= n; i++){
  sum += i
 }
 return sum
}
console.log(sum_to_n_a(5))
// Solution 2
var sum_to_n_b = function(n){
 var sum = Array.from(n).reduce((sum, i) => sum + i)
 return sum
}
console.log(sum_to_n_b([1, 2, 3, 4, 5]))
// Solution 3
var sum_to_n_c = function(n){
  let sum = 0
  let i = 0
  while (i <= n) {
   sum += i
   i++
  }
  return sum
}
console.log(sum_to_n_c(5))
