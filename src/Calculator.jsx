import React, { useState } from 'react'

function Calculator() {
  const [sum, setSum] = useState("0")

  function isOperator(ch) {
    return /[+\-*/]/.test(ch)
  }

  function handleDelete() {
    setSum(prev => (prev.length <= 1 ? "0" : prev.slice(0, -1)))
  }

  const press = (val) => {
    console.log("pressed:", val)

    if (val === "AC") {
      setSum("0")
      return
    }

    if (val === "Del") {
      handleDelete()
      return
    }

    if (val === "%") {
      try {
        const res = Function(`return (${sum})`)()
        setSum(String(res / 100))
      } catch (e) {
        setSum("Error")
      }
      return
    }

    if (val === "=") {
      try {
        const trimmed = isOperator(sum[sum.length - 1]) ? sum.slice(0, -1) : sum
        const res = Function(`return (${trimmed})`)()
        setSum(String(res))
      } catch (err) {
        setSum("Error")
      }
      return
    }

    const lastCh = sum[sum.length - 1]
    if (isOperator(lastCh) && isOperator(val)) {
      setSum(prev => prev.slice(0, -1) + val)
      return
    }

    if (val === ".") {
      const parts = sum.split(/[+\-*/]/)
      const lastNum = parts[parts.length - 1]
      if (lastNum.includes(".")) return
    }

    if (sum === "0") {
      if (val === "00") {
        setSum("0")
        return
      }
      if (val === "0") {
        setSum("0")
        return
      }
      if (val === ".") {
        setSum("0.")
        return
      }
      if (!isNaN(val)) {
        setSum(String(val))
        return
      }
    }
    setSum(prev => prev + String(val))
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="border rounded-xl border-gray-500 bg-black p-4 flex flex-col gap-3">

        <div>
          <h1 className="text-right text-white text-3xl p-3 bg-gray-900 rounded-md"> {sum} </h1>
        </div>

        <div className="flex gap-3">
          <button className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center" onClick={() => press("AC")}> AC </button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("%")}> % </button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("Del")}> Del </button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("/")}> / </button>
        </div>

        <div className="flex gap-3">
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("7")}>7</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("8")}>8</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("9")}>9</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("*")}>*</button>
        </div>

        <div className="flex gap-3">
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("4")}>4</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("5")}>5</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("6")}>6</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("-")}>-</button>
        </div>

        <div className="flex gap-3">
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("1")}>1</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("2")}>2</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("3")}>3</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("+")}>+</button>
        </div>

        <div className="flex gap-3">
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("00")}>00</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press("0")}>0</button>
          <button className="w-12 h-12 bg-gray-500 text-white rounded-full flex items-center justify-center" onClick={() => press(".")}>.</button>
          <button className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center" onClick={() => press("=")}>=</button>
        </div>

      </div>
    </div>
  )
}

export default Calculator
