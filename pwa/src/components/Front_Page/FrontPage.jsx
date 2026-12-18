import { useState } from "react";

import { Smartphone, MonitorPc, SquareArrowUpExit, SquarePlus, Check, EllipsisVertical, Download, LayoutGridPlus, MonitorDown, Computer} from "lucide-react";

import "./FrontPage.css"


function FrontPage () {

    const [android, setAndroid] = useState (false);
    const [ios, setIos] = useState (true);
    const [windows, setWindows] = useState (false)

    return (
        <>
            <div className = "FrontPage_Div">

                <h1 className = "FrontPage_Header"> Como Instalar </h1>
                <p className = "FrontPage_SubHeader"> Seleciona o teu dispositivo para começar </p>

                <button className = "IOS" onClick = {() => {setIos (true); setAndroid (false); setWindows (false)}}> <Smartphone size = {10} /> IOS </button>
                <button className = "Android" onClick = {() => {setAndroid (true); setIos (false); setWindows (false)}}> <Smartphone size = {10} /> Android </button>
                <button className = "Windows" onClick = {() => {setWindows (true); setIos (false); setAndroid (false)}}> <MonitorPc size = {10}/> Desktop </button>

            </div>


            <div className = "FrontPage_PopUps_Div"> 

                {ios && (
                    <>
                        <span className = "FrontPage_PopUp_IOS_1"> 1 </span>
                        <p className = "FrontPage_PopUp_IOS_1_Header"> Abre o menu partilhar </p>
                        <p className = "FrontPage_PopUp_IOS_1_SubHeader"> Toca no ícone de partilha no Safari. </p>
                        <span className = "FrontPage_PopUp_IOS_1_Logo"> <SquareArrowUpExit size = {25}/> </span>

                        <span className = "FrontPage_PopUp_IOS_2"> 2 </span>
                        <p className = "FrontPage_PopUp_IOS_2_Header"> Adicionar ao ecrã principal </p>
                        <p className = "FrontPage_PopUp_IOS_2_SubHeader"> Desliza pelas opções até encontrares esta ação. </p>
                        <span className = "FrontPage_PopUp_IOS_2_Logo"> <SquarePlus size = {25}/> </span>

                        <span className = "FrontPage_PopUp_IOS_3"> 3 </span>
                        <p className = "FrontPage_PopUp_IOS_3_Header"> Confirma a instalação </p>
                        <p className = "FrontPage_PopUp_IOS_3_SubHeader"> Toca em Adicionar. A aplicação aparece no ecrã principal. </p>
                        <span className = "FrontPage_PopUp_IOS_3_Logo"> <Check  size = {25}/> </span>

                        <hr/>
                    </>
                )}


                {android && (
                    <>

                        <span className = "FrontPage_PopUp_AND_1"> 1 </span>
                        <p className = "FrontPage_PopUp_AND_1_Header"> Abrir o menu do Chrome </p>
                        <p className = "FrontPage_PopUp_AND_1_SubHeader"> Toca nos três pontos do browser. </p>
                        <span className = "FrontPage_PopUp_AND_1_Logo"> <EllipsisVertical size = {25}/> </span>

                        <span className = "FrontPage_PopUp_AND_2"> 2 </span>
                        <p className = "FrontPage_PopUp_AND_2_Header"> Instalar a aplicação </p>
                        <p className = "FrontPage_PopUp_AND_2_SubHeader"> Seleciona Instalar aplicação ou Adicionar ao ecrã principal. </p>
                        <span className = "FrontPage_PopUp_AND_2_Logo"> <Download size = {25}/> </span>

                        <span className = "FrontPage_PopUp_AND_3"> 3 </span>
                        <p className = "FrontPage_PopUp_AND_3_Header"> Confirma a instalação </p>
                        <p className = "FrontPage_PopUp_AND_3_SubHeader"> A aplicação ficará disponível no teu dispositivo. </p>
                        <span className = "FrontPage_PopUp_AND_3_Logo"> <Check  size = {25}/> </span>
                        
                        <hr/>

                    </>
                )}


                {windows && (
                    <>

                        <span className = "FrontPage_PopUp_WND_1"> 1 </span>
                        <p className = "FrontPage_PopUp_WND_1_Header"> Procura o ícone de instalação </p>
                        <p className = "FrontPage_PopUp_WMD_1_SubHeader"> Na barra de endereço do browser. </p>
                        <span className = "FrontPage_PopUp_WND_1_Logo"> <LayoutGridPlus size = {25}/> </span>

                        <span className = "FrontPage_PopUp_WND_2"> 2 </span>
                        <p className = "FrontPage_PopUp_WND_2_Header"> Instalar a aplicação </p>
                        <p className = "FrontPage_PopUp_WND_2_SubHeader"> Seleciona Instalar aplicação. </p>
                        <span className = "FrontPage_PopUp_WND_2_Logo"> <MonitorDown size = {25}/> </span>

                        <span className = "FrontPage_PopUp_WND_3"> 3 </span>
                        <p className = "FrontPage_PopUp_WND_3_Header"> Confirma a instalação </p>
                        <p className = "FrontPage_PopUp_WND_3_SubHeader"> A aplicação ficará disponível no teu desktop. </p>
                        <span className = "FrontPage_PopUp_WND_3_Logo"> <Computer  size = {25}/> </span>
                        
                        <hr/>

                    </>
                )}

            </div>
        </>
    )
}

export default FrontPage;