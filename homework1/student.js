let student={
    name:"Nguyen Van A",
    age:20,
    gender:"male",
    score:{
        math:8,
        english:7,
        science:9
    }
};
let print=document.getElementById("print");
print.innerHTML=`<p>Tên sinh viên: ${student.name}</p>
<b>Tuổi: ${student.age}</b>`
let scoreValue=Object.values(student.score)
let total =0
for (let score of scoreValue ){
    total=+score;
}
let average=total/scoreValue.length;
document.getElementById("score").innerHTML=`<p>Điểm trung bình ${student.name} là ${average.toFixed(2)}</p>`;
student.address="Hanoi";
delete student.gender;