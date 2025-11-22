import { useState,useCallback, useEffect , useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  
// we took use state for length as length hume 8 se hi start krni thi
const [numberAllowed, setNumberAllowed] = useState(false); // we wnated to keep it false by initial 
const[charAllowed, setCharAllowed] = useState(false);
const[password, setPassword]= useState("")

//useRef hook
const passwordRef=useRef(null)
//ref islie lia h ki user experience acha hojae just for that


//password generator we will make
const passwordGenerator = useCallback(()=>{// it is used for memoization
  let pass =""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(numberAllowed){
    str += "0123456789"// this says ki agr numbers allowed hai toh mai ye add kr dugi string mai
  }
  if(charAllowed){
    str +="!@#$%^&*-_+=[]{}~`"// if char is allowed then add these to the string 
  }
  // ab hum loop lga ke password mai str randomly choose kr skte hai but kitna loop chlega that will be determined by the length
for(let i =1;i<= length ;i++){
  let char = Math.floor(Math.random()*str.length + 1)
  pass += str.charAt(char)
  setPassword(pass)
}
}, [length, numberAllowed,charAllowed, setPassword]) 
//usecallback mai ek function pass hota h or dependencies pass hoti hai dependencies are passed in the form of array in this
//use callback memorize krta h method ko 


const copyPasswordToClipboard=useCallback(()=>{
  passwordRef.current?.select();
  //passwordRef.current?.setSelectionRange(0,101)//isme value will be selected but sirf utni jitni range mai hai
  window.navigator.clipboard.writeText(password)// write/copy the input in the clipboard
},[password]);





//useEffect is used to work after rendering
useEffect(()=>{
  passwordGenerator()
},[length, numberAllowed,charAllowed, passwordGenerator])
return (
    <>
  <div className ='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700
  '>
    <h1 className='text-white text-center my-3'>Password generator</h1>
    <div className="flex shadow rounded-lg overflow-hidden mb-4">
      <input 
      type = "text"
     value={password}
     className="outline-none w-full py-1 px-3"
     placeholder ="password"
     readOnly
     ref={passwordRef}
     />
     <button className = 'outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
     onClick={copyPasswordToClipboard}
     >copy</button>
    </div>
    <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>
        <input 
        type="range" 
        min={6}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>{setLength(e.target.value)}}
        />
        <label>Length: {length}</label>
      </div>
      <div className='flex items-center gap-x-1'>
        <input 
        type="checkbox" 
        defaultChecked ={numberAllowed}
         id="numberInput"
         onChange={()=>{
          setNumberAllowed((prev)=>
            !prev);
         }} 
         />
         <label htmlFor="numberInput">Numbers</label>
      </div>
      <div className="flex items-center gap-x-1">
        <input 
        type="checkbox" 
        id="characterInput"
        defaultChecked={charAllowed}
        onChange={()=>{
          setCharAllowed((prev)=>!prev);
        }}
        />
        <label htmlFor='characterInput'>Characters</label>
      </div>
    </div>
  </div>
    </>
  )
}

export default App
// Think of your two functions in your app:
// Function	Why use useCallback	Kid Version
// passwordGenerator	Used in useEffect → don’t run effect unnecessarily	Keep the chef the same until recipe changes
// copyPasswordToClipboard	Passed to a button → avoid unnecessary re-render	Keep the magic finger same until password changes
// 🔥 Key Concept Link

// useEffect + passwordGenerator: Effect depends on function → need useCallback to prevent repeated runs

// Button onClick + copyPasswordToClipboard: Function passed as prop → useCallback to avoid unnecessary recreation

// Why you used useCallback here:

// This function is used inside useEffect:

// useEffect(() => {
//   passwordGenerator()
// }, [length, numberAllowed, charAllowed, passwordGenerator])


// Without useCallback, every render would create a new passwordGenerator function.

// Because the effect depends on passwordGenerator, the effect would run every time, even if nothing changed → unnecessary password generation.

// Wrapping it in useCallback remembers the function until its dependencies (length, numberAllowed, charAllowed) change.



// 2️⃣ copyPasswordToClipboard
// Your code:
// const copyPasswordToClipboard = useCallback(() => {
//   passwordRef.current?.select()
//   window.navigator.clipboard.writeText(password)
// }, [password])

// Why you used useCallback here:

// This function is passed directly to onClick of the button:

// <button onClick={copyPasswordToClipboard}>copy</button>


// Every render creates a new function if not wrapped.

// React doesn’t really need to re-render the button, but in bigger apps with many children, new functions passed as props cause unnecessary re-renders.

// Wrapping in useCallback keeps the function the same until password changes, so React can optimize.