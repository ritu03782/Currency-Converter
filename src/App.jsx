import { useState, useId } from 'react'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'
import { InputBox } from './component'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [clicked , setClicked]=useState(false);
  const [clicked2 , setClicked2]=useState(false);

  const currencyChoices = useCurrencyInfo(from)
  const choices = Object.keys(currencyChoices)
  const uniqueId = useId("")

  const convert = () => {
    if (!currencyChoices[to]) return;
    setConvertedAmount(amount * currencyChoices[to])
  }

  const buttonClicked=()=>{
    setClicked(true);
    setTimeout(()=>setClicked(false),1000);
  }

  const buttonClicked2=()=>{
    setClicked2(true);
    setTimeout(()=>setClicked2(false),1000);
  }

  const swap = () => {
    const tempFrom = from;
    const tempTo = to;
    const tempAmount = amount;
    const tempConverted = convertedAmount;

    setFrom(tempTo);
    setTo(tempFrom);
    setAmount(tempConverted);
    setConvertedAmount(tempAmount);
  }

  
  const handleSubmit = (e) => {
    e.preventDefault();
    convert(); 
  }


  return (
    <>
      <div className="bg-[url('/pexels.jpg')] bg-cover bg-fixed bg-center w-full h-screen ">
        <form className="pt-40 relative " id={uniqueId} onSubmit={handleSubmit}>
          <div className='pb-2'>
            <InputBox
              label="From"
              amount={amount}
              onAmountChange={(amount) => setAmount(amount)}
              selectCurrency={from}
              onCurrencyChange={(currency) => setFrom(currency)}
              currencyOptions={choices}
              
            />
          </div>
          <div className='flex justify-center w-full absolute top-[55%] z-10' >
            <button
              type="button"
              onClick={()=>{swap(),buttonClicked()}}
              className={`${clicked ? 
                'bg-blue-900 translate-y-0 border-none' : 
                'bg-blue-600 -translate-y-1 border-r-4 border-b-4 border-black'} 
                transition-colors duration-200 rounded-xl text-white text-[20px] cursor-pointer font-medium shadow-lg px-4 py-2 
               `}
            >
              Swap
            </button>
          </div>
          <div className='pt-2'>
            <InputBox
              label="To"
              amount={convertedAmount}
              selectCurrency={to}
              onCurrencyChange={(currency) => setTo(currency)}
              amountDisabled={true}
              currencyOptions={choices}
            />
          </div>
          <div className="flex justify-center w-full ">
            <button type="submit"
             onClick={()=>{buttonClicked2()}}
             className={`${clicked2 ? 
                'bg-blue-900 translate-y-0 border-none' : 
                'bg-blue-600 -translate-y-1 border-r-4 border-b-4 border-black'} 
                transition-colors duration-200 bg-blue-600 rounded-md text-white text-[25px] w-1/2 mt-3 h-13 font-medium shadow-lg cursor-pointer`}>
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default App

