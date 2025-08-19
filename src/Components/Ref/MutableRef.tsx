import { useEffect, useState,useRef } from "react"

export const MutablerRef = () => {
    const [timer,setTimer] = useState(0)
    const interValref = useRef<number | null>(undefined)

    const stopTimer = () => {
        if(interValref.current) window.clearInterval(interValref.current)
        
    }
    useEffect(() => {
        interValref.current = window.setInterval(() => {
            setTimer((timer) => timer + 1)
        },1000)
        return () => {
            stopTimer()
        }
    },[])

    return(
        <div>
            HookTimer - {timer}
            <button onClick={() => {stopTimer()}}>Stop Timer</button>
        </div>
    )
}