
const full_data = [{
    "name" : "navya",
}]
const student_details = (req,res)=>{
    // const data = {"name" : "deepthi", "personality":"yedhavalakey pedha yedhava"};
    res.send(full_data);
}
const add_details = (req,res) =>{
    const data = req.body;
    console.log(data);
    full_data.push(data);
    res.send("Data added");
}
export  {student_details,add_details};