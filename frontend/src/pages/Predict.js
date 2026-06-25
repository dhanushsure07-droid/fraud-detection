import { useState } from "react";
import { api } from "../services/api";

const SAMPLE_FRAUD =
"-5.5,4.3,-7.2,3.8,-2.1,1.7,-3.9,2.2,-4.5,5.1,-6.0,4.7,-3.3,-2.5,1.1,-3.6,-2.7,4.0,-1.9,3.5,-4.8,2.9,-3.7,1.8,-2.4,3.1,-4.2,2.5,2500";

const SAMPLE_LEGIT =
"1.0,0.1,0.5,-0.3,0.2,0.1,-0.1,0.3,0.2,-0.1,0.1,0.05,-0.2,0.1,0.3,-0.1,0.2,0.05,0.1,-0.05,0.1,0.2,-0.1,0.05,0.1,-0.05,0.1,-0.05,25.00";

export default function Predict() {

const [input,setInput] = useState("");
const [result,setResult] = useState(null);
const [loading,setLoading] = useState(false);
const [error,setError] = useState("");

const handlePredict = async () => {

setError("");
setResult(null);

const values = input
.split(",")
.map(v => parseFloat(v.trim()))
.filter(v => !isNaN(v));

if(values.length < 10){
setError("Please enter at least 10 comma-separated numerical values.");
return;
}

setLoading(true);

try{

const res = await api.predict(values);

const probability = res.probability ?? 0;

const fraud_prediction = probability > 0.5 ? 1 : 0;

const status = fraud_prediction === 1
? "Fraudulent"
: "Legitimate";

const risk_level =
probability > 0.7
? "High"
: probability > 0.4
? "Medium"
: "Low";

setResult({
probability,
fraud_prediction,
status,
risk_level
});

}catch{

setError(
"Could not connect to backend. Make sure Flask is running on port 5000."
);

}

setLoading(false);

};

const pct = result
? (result.probability * 100).toFixed(2)
: 0;

return(

<div>

<div className="page-header">

<h2 className="page-title">
Fraud Prediction
</h2>

<p className="page-subtitle">
Enter transaction feature values to get a fraud probability score.
</p>

</div>

<div className="grid-2">

<div className="card">

<div className="section-title">
Transaction Input
</div>

<div className="form-group">

<label>
Feature Values (comma-separated)
</label>

<textarea
rows={6}
value={input}
onChange={e => setInput(e.target.value)}
placeholder="V1, V2, V3 ... V28, Amount"
/>

<div className="text-muted mt-8">

Enter 29 values: V1–V28 + Amount

</div>

</div>

<div style={{display:"flex",gap:10,flexWrap:"wrap"}}>

<button
className="btn btn-primary"
onClick={handlePredict}
disabled={loading || !input.trim()}
>

{loading ? "Analyzing..." : "Analyze Transaction"}

</button>

<button
className="btn btn-outline"
onClick={()=>setInput(SAMPLE_FRAUD)}
>

Load Fraud Sample

</button>

<button
className="btn btn-outline"
onClick={()=>setInput(SAMPLE_LEGIT)}
>

Load Legit Sample

</button>

</div>

{error && (

<div style={{
marginTop:16,
padding:"10px 14px",
background:"#2b1111",
borderRadius:8,
fontSize:13
}}>

{error}

</div>

)}

</div>

<div>

{result ? (

<div className={`result-box ${result.fraud_prediction===1 ? "result-fraud":"result-safe"}`}>

<div className="result-title">

{result.status} Transaction

</div>

<div className="text-muted">

Risk Level:
<strong> {result.risk_level}</strong>

</div>

<div style={{marginTop:20}}>

<div style={{display:"flex",justifyContent:"space-between"}}>

<span>Fraud Probability</span>

<span>{pct}%</span>

</div>

<div className="prob-bar-wrap">

<div
className="prob-bar-fill"
style={{
width:`${pct}%`,
background:
pct>70
?"red"
:pct>40
?"orange"
:"green"
}}
/>

</div>

</div>

<div style={{
marginTop:20,
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:12
}}>

<div>

<div>Prediction</div>

<div>{result.status}</div>

</div>

<div>

<div>Probability</div>

<div>{pct}%</div>

</div>

<div>

<div>Risk Level</div>

<div>{result.risk_level}</div>

</div>

<div>

<div>Model</div>

<div>Random Forest</div>

</div>

</div>

</div>

):( 

<div className="card">

Enter transaction values and click Analyze

</div>

)}

</div>

</div>

</div>

);
}