import { useState } from "react";

import { Smartphone, MonitorPc, SquareArrowUpExit } from "lucide-react";

function FrontPage () {

    const [android, setAndroid] = useState (false);
    const [ios, setIos] = useState (true);
    const [windows, setWindows] = useState (false)

    return (
        <>
            <div className = "FrontPage_Div">

                <h1 className = "FrontPage_Header"> Como Instalar </h1>
                <p className = "FrontPage_SubHeader"> Seleciona o teu dispositivo para começar </p>

                <button className = "IOS" onClick = {() => setIos (true)}> <Smartphone size = {10} /> IOS </button>
                <button className = "Android" onClick = {() => setAndroid (true) && setIos (false)}> <Smartphone size = {10} /> Android </button>
                <button className = "Windows" onClick = {() => setWindows (true) && setIos (false)}> <MonitorPc size = {10}/> </button>

            </div>


            <div className = "FrontPage_PopUps_Div"> 

                {ios && (
                    <>
                        <span className = "FrontPage_PopUp_IOS_1"> 1 </span>
                        <p className = "FrontPage_PopUp_IOS_1_Header"> Abre o menu partilhar </p>
                        <p className = "FrontPage_PopUp_IOS_1_SubHeader"> Toca no ícone de partilha no Safari </p>
                        <span className = "FrontPage_PopUp_IOS_1_Logo"> <SquareArrowUpExit size = {25}/> </span>

                    </>
                )}

            </div>
        </>
    )
}

export default FrontPage;