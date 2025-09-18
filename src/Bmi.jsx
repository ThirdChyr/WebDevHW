import { useRef,useState } from "react";

function BmiText({bmi})
{
    if(bmi < 18.5) return (<>
    <h1>Skinny</h1>
    <img src="skinnt.jpg" alt="Skinny"/>
    </>);;
    if(bmi < 24.9) return (<>
    <h1>Normal</h1>
    <img src="normall.jpg" alt="Normal"/>
    </>);
   
    return  (<><h1>Overweight</h1>
    <img src="fatcat.jpg" alt="Overweight"/>
    </>);
}
export default function Bmi()
{
    const W_InputRef = useRef(null);
    const H_InputRef = useRef(null);
    const [bmi, setBmi] = useState(0.0);
    function calculateBmi()
    {
      let weight = parseFloat(W_InputRef.current.value);
      let height = parseFloat(H_InputRef.current.value) / 100; // แปลง cm เป็น m
      setBmi((weight / (height * height)).toFixed(2));
    }

    return(<div>
    <h1>BMI Calculator</h1>
    <input ref={W_InputRef} placeholder="Weight (kg)" />
    <input ref={H_InputRef} placeholder="Height (cm)" />
    <button onClick={calculateBmi}>Submit</button>
    {bmi && <h2>Your BMI is: {bmi}</h2>}
    <BmiText bmi={bmi} />
    </div>);
}