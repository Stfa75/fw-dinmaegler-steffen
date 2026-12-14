import Image from "next/image";
import "./reklameapp.css"; 


export default function Reklame() {

return (

    <>
<article className="appreklame">

    <section className="venstre-side">
        <div className="introtekst">
        <h1>Hold dig opdateret <br/>
        på salgsprocessen</h1>
        <p>Når du sælger din bolig hos Din Mægler, kommunikerer du nemt med den <br/>
        ansvarlige mægler eller butik med vores app. Her kan du også se statistik på interessen <br/>
         for din bolig i alle vores salgskanaler.</p>
        </div>

        <section className="appknapper"> 
            <div className="appleknap">
            <Image
            src="/playstorelogo.png"
            alt="Apple Logo"
            width={20}
            height={20}
            />
            <p>Google Play</p>
            </div>
            <div className="googleknap">
            <Image
            src="/applelogo.png"
            alt="Google Logo"
            width={20}
            height={20}
            />
            <p>Apple Store</p>
            </div>
        </section>
    </section>
    <section className="højre-side">
            <div className="screen1">
            <Image
            src="/googlescreen.png"
            alt=" android skærm"
            width={270}
            height={425}
            />
            </div>
            <div className="screen2">
            <Image
            src="/applescreen.png"
            alt="apple skærm"
            width={270}
            height={425}
            />
            </div>

    </section>
</article>
    
    </>
)}
