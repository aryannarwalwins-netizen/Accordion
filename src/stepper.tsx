import react,{useState} from "react"
const step=["personal Info", "Address", "Review", "submit"]
function Stepper(){
   const [active, setActive]= useState(0)
   const [formData, setFormData]=useState({
    name:"",
    email:"",
  address:"",
  city:""
   })

   const handleChange=(event)=>{
    const {name, value}= event.target;
    setFormData((prev)=>({
...prev,
        [name]: value
    })
   )}

   const stepValid=()=>{
if(active===0){
    return formData.name && formData.email
}
if(active===1){
    return formData.address && formData.city
}
return true
   }

   const handlenext=()=>{
    if(stepValid())
        setActive((prev)=>prev +1)
   }
   const handleback=()=>{
    setActive((prev)=>prev - 1)
   }
   const submitData=()=>{
    console.log("submit data", formData)
   }
    return(
        <>
        <div className="stepper-container">
        {step.map((step, index)=>(
<div
            key={index}
            className={`step ${index === active ? "active" : ""} ${
              index < active ? "completed" : ""
            }`}
          >

         {step}
          </div>

        ))}
      {active===0 &&(
        <div className="form-section">
            <h2>Personal Info</h2>
            <input 
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            />
            <input
            type="text"
            name ="email"
            placeholder = "Email"
            value={formData.email}
            onChange={handleChange}
            />
        </div>
        
        )}    
      {active===1 && (
        <div className="form-section">
            <h2>Address</h2>
            <input 
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            />
            <input 
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            />
        </div>
      )}  

{active===2 && (
    <div className="form-section">
        <h2>Review</h2>
        <p><strong>Name :{formData.name}</strong></p>
        <p><strong>email :{formData.email}</strong></p>
        <p><strong>Address :{formData.address}</strong></p>
        <p><strong> city :{formData.city}</strong></p>
    </div>
)}

{active===3 &&(
    <div className="form-section">
        <h2>submit</h2>
        <button onClick={submitData}> submit</button>
    </div>

)}

<div className="buttons">

    <button onClick={handleback} disabled={active===0}>Back</button>
{active< step.length -1 &&(
<button onClick={handlenext} disabled={!stepValid()}>Next</button>

)}
</div>
 </div>
        </>
    )
};
export default Stepper;

