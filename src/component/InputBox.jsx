import {useId} from 'react'
function InputBox({
label,
amount,
onAmountChange,
selectCurrency,
onCurrencyChange,
amountDisabled=false,
currencyOptions=[],
currencyDisabled=false,
}){

 const uniqueId=useId("");

 return (<>
 <div className='flex justify-center w-full h-30 ' >
 <div className='w-1/2 bg-white rounded-lg flex justify-between items-center'>
 <div className='lg:ml-15 sm:ml-5 mb-4 '>
 <label className='block text-gray-700 text-xl ' htmlFor={uniqueId}>
    {label}
 </label>
<br/>
 <input
 type="Number"
 placeholder="Amount"
 id={uniqueId}
 value={amount}
 disabled={amountDisabled}
 onChange={(e)=>onAmountChange && onAmountChange(Number(e.target.value))}
 className='border-2 border-gray-700 bg-gray-200 text-center rounded-sm '
 />
</div>
<div className='lg:mr-15  sm:mr-5 mb-4'>
 <label  className='block text-gray-700 text-xl' htmlFor={uniqueId}>Currency Type</label>
 <br/>
 <select
 className='border-2 border-gray-700 bg-gray-200 text-center rounded-sm px-7'
  value={selectCurrency}
  onChange={(e)=>{
   onCurrencyChange && onCurrencyChange(e.target.value)
  }}
  disabled={currencyDisabled}>
   {currencyOptions.map((currency)=>(
      <option key={currency} value={currency}>{currency}</option>
   ))
   }
 </select>
 </div>
 </div></div>
 </>)

}
export default InputBox;