import Prachi from '../assets/flowers.jpg'
import Course from './Course'

export default function Person(){
    const name ="Prachi Joshi"
    const age =20
    const addr ="Belgavi"
    return <div>
        <div>
        <img src={Prachi} width={400}/>
        <h5>{name.toUpperCase()}</h5>
        Age:{age + 1}<br/>
        Address :{addr}
        <hr/>
        <Course title="MERN Full Stack" duration={80} fees={14000.0}/>
        <Course title="Java Full Stack" duration={120} fees={18000.0}/>
        <Course title="Agentic AI " duration={60} fees={12000.0}/>
        <Course title="Device Drivers" duration={150} fees={24000.0}/>

        </div>
    </div>
}