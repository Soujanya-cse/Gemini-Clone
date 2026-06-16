import { createContext, useEffect, useState } from "react";
import main from "../../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

    const [input,setInput]=useState("");
    const [recentPrompt,setRecentPrompt]=useState("");
    const [prevPrompts,setPrevPrompts]=useState([]);
    const [showResult,setShowResult]=useState(false);
    const [loading,setLoading]=useState(false);
    const [resultData,setResultData]=useState("")

    const delayPara = (index,nextWord) => {
        setTimeout(function(){
            setResultData(prev=>prev+nextWord);
        },75*index)
    }

    const newChat=()=>{
        setLoading(false)
        setShowResult(false)
    }

    const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);

    let response;

    try {
        if (prompt) {
            setRecentPrompt(prompt);
            response = await main(prompt);
        } else {
            setPrevPrompts(prev => [...prev, input]);
            setRecentPrompt(input);
            response = await main(input);
        }

        let formattedResponse = response || "";

        formattedResponse = formattedResponse
            .split("**")
            .map((part, i) =>
                i % 2 === 1 ? `<b>${part}</b>` : part
            )
            .join("");

        formattedResponse = formattedResponse
            .split("*")
            .join("<br/>");

        let words = formattedResponse.split(" ");

        for (let i = 0; i < words.length; i++) {
            delayPara(i, words[i] + " ");
        }

    } catch (error) {
        console.error(error);
    } finally {
        setLoading(false);
        setInput("");
    }
};
    

    const contextValue = {
       prevPrompts,
       setPrevPrompts,
       onSent,
       setRecentPrompt,
       recentPrompt,
       showResult,
       loading,
       resultData,
       input,
       setInput,
       newChat
    };

    return(
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider