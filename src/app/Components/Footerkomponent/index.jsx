import Image from "next/image";

export default function Footer() {

    return (

        <>
            <article>

                <section className="top">
                    <div className="logoImg">
                        <Image
                            src="/logo"
                            alt="Billede af firmalogo"
                            width={300}
                            height={50}
                        />
                    </div>
                    <div>
                        <p>There are many variations of passages of Lorem Ipsum available, but the majority have <br />
                            suffered alteration in some form, by injected humour, or randomised words.</p>
                    </div>
                </section>
                <section className="middlepart">

                    <div className="side1">
                        <div className="telefonnummer">
                            <Image
                                src="/telefomror.png"
                                alt="telefonikon"
                                width={60}
                                height={60}
                            />
                            <p>ring til os <br />
                                +45 7070 4000</p>
                        </div>
                        <div className="papirflyver">
                            <Image
                                src="/papirflyver.png"
                                alt="telefonikon"
                                width={60}
                                height={60}
                            />
                            <p>send en mail <br />
                                4000@dinmaegler.com</p>
                        </div>
                        <div className="mapikon">
                            <Image
                                src="/mapikon.png"
                                alt="telefonikon"
                                width={60}
                                height={60}
                            />
                            <p>Butik <br />
                                Strændertorvet 78, 4000 Roskilde</p>
                        </div>
                        <p>Din Mægler Roskilde, er din <br />
                            boligibutik i lokalområdet.</p>
                    </div>
                    <div className="side2">

                        <div className="Navigation">
                            <h1>Quick Links</h1>

                            <nav aria-label="footerNav">
                                <ul>
                                    <li><a href="/boliger">Boligere til salg</a></li>
                                    <li><a href="/maegler">Mæglere</a></li>
                                    <li><a href="/kontakt">Kontakt os</a></li>
                                    <li><a href="/admin">Log ind / Bliv bruger</a></li>
                                </ul>
                            </nav>
                            <div>
                              <p>Medlem af <br />
                                DMS <br />
                                Dansk mægler sammenslutning</p>  
                            </div>
                            
                        </div>




                    </div>


                </section>












            </article>

        </>
    )
}