import React, { useState } from 'react'
import '../css/currency.css';
import { FaCircleArrowRight } from "react-icons/fa6";
import axios from 'axios';

let BASE_URL = "https://api.freecurrencyapi.com/v1/latest";
let API_KEY ="fca_live_txsj2E6Vj42fpQ0rLCiNriYQdiPFIwkgtcbxiyWE";


function Currency() {

    const [amount, setAmount] = useState();
    const [fromCurreny, setFromCurreny] = useState('USD');
    const [toCurrency, setToCurrency] = useState('TRY');
    const [result, setResult] = useState(0);

    const exchange = async () => {
        // console.log(amount)
        // console.log(fromCurreny)
        // console.log(toCurrency)

         const response= await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurreny}`);

         const result = (response.data.data[toCurrency] * amount).toFixed(2);
        setResult(result);
    }

  return (
    <div className='currency-div'>
        <div style={{ fontFamily:'cursive', backgroundColor:'black',textAlign:'center', color:'white', marginTop:'25px',borderRadius:'3px'}}>
            <h3>DÖVİZ KURU UYGULAMASI</h3>
        </div>

        <div style={{marginTop:'25px'}}>

        <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" className='amount' />

        <select onChange={(e) => setFromCurreny(e.target.value)} className='from-currency-option'>
            <option>USD</option>
            <option>EUR</option>
            <option>TRY</option>
        </select>

        <FaCircleArrowRight  style={{fontSize:'30px' , color:'white',marginRight:'10px', marginTop:'20px', backgroundColor:'black'}} />


        <select onChange={(e) => setToCurrency(e.target.value)} className='to-currency-option'>
            <option>TRY</option>
            <option>EUR</option>
            <option>USD</option>
        </select>

       

        <input value={result} onChange={(e) => setResult(e.target.value)}  type="number" className='result' />

        </div>
        <div>
            <button onClick={exchange} className='change-button'>Çevir</button>
        </div>
        
    </div>
  )
}

export default Currency