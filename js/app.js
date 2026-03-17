const subjects = [
"ENGLISH LANGUAGE","MATHEMATICS","CIVIC EDUCATION","PHYSICS",
"CHEMISTRY","BIOLOGY","ECONOMICS","GEOGRAPHY","DATA PROCESSING",
"AGRIC. SCIENCE","FURTHER MATHS","COMPUTER STUDIES",
"FINANCIAL ACCOUNT","COMMERCE","GOVERNMENT",
"LITERATURE IN ENGLISH","YORUBA","IRK","CRS","FRENCH",
"BOOK KEEPING","ANIMAL HUSBANDRY","MARKETING","DIGITAL TECHNOLOGY"
];

window.onload = () => {
    let table = document.getElementById("table");
    subjects.forEach(sub => {
        let row = table.insertRow();
        row.innerHTML = `
        <td>${sub}</td>
        <td><input type="number" max="40" onchange="calc()"></td>
        <td><input type="number" max="60" onchange="calc()"></td>
        <td class="total"></td>
        <td class="grade"></td>`;
    });
};

function grade(t){
    if(t>=75)return"A1";
    if(t>=70)return"B2";
    if(t>=65)return"B3";
    if(t>=60)return"C4";
    if(t>=55)return"C5";
    if(t>=50)return"C6";
    if(t>=45)return"D7";
    if(t>=40)return"E8";
    return"F9";
}

function calc(){
    let rows=document.querySelectorAll("#table tr");
    let total=0,count=0;
    rows.forEach((r,i)=>{
        if(i===0)return;
        let ca=r.cells[1].children[0].value||0;
        let ex=r.cells[2].children[0].value||0;
        let sum=+ca + +ex;
        r.cells[3].innerText=sum;
        r.cells[4].innerText=grade(sum);
        total+=sum; count++;
    });
    let avg=count? (total/count).toFixed(2):0;
    document.getElementById("total").innerText=total;
    document.getElementById("avg").innerText=avg;
}

function loadStudents(){
    let cls=document.getElementById("classSelect").value;
    fetch("php/get_students.php?class="+encodeURIComponent(cls))
    .then(r=>r.json())
    .then(data=>{
        let select=document.getElementById("studentSelect");
        select.innerHTML="";
        data.forEach(s=>{
            let opt=document.createElement("option");
            opt.value=s.id;
            opt.text=`${s.surname} ${s.first_name} ${s.other_names}`;
            select.appendChild(opt);
        });
    });
}

function submitResult(){
    let rows=document.querySelectorAll("#table tr");
    let subjectsData=[];
    rows.forEach((r,i)=>{
        if(i===0)return;
        subjectsData.push({
            name:r.cells[0].innerText,
            ca:r.cells[1].children[0].value||0,
            exam:r.cells[2].children[0].value||0
        });
    });

    let data={
        student_id:document.getElementById("studentSelect").value,
        session:document.getElementById("session").value,
        term:document.getElementById("term").value,
        status:document.getElementById("status").value,
        average:document.getElementById("avg").innerText,
        subjects:subjectsData
    };

    fetch("php/save_result.php",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(data)
    })
    .then(res=>res.text())
    .then(cert_id=>{
        let qrData="http://localhost/cshs/php/verify.php?id="+cert_id;
        document.getElementById("qr").innerHTML="";
        new QRCode(document.getElementById("qr"),qrData);
        document.getElementById("certificate").style.display="block";
        window.print();
    });
}
