const a=5;
const arr=[1,2,3];
// a=10; 
arr.push(4);
console.log(a);
console.log(arr);

//dòng thứ 3 khi bỏ // thì sẽ bị lỗi do const không cho phép thay đổi gtri khi 1 biến nguyên đã khai báo
// dòng 4 không bị lỗi do thay đổi bên trong arr chứ không thay đổi arr