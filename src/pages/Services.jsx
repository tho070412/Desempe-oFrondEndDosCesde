import { Sidebar } from "../components/Sidebar"
import { Card } from "../components/Card"
import { Footer } from "../components/Footer"
export function Services(){
    return(
        <main>
            <Sidebar/>
            <section>
                
                <h2>componente 1</h2>
                <section>
                    <Card/>
                    <Card/>
                    <Card/>
                </section>
                <Footer/>                
            </section>
        </main>
    );
}