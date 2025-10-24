import { NavLink } from "react-router-dom"

export const Header=()=>{
    return(
        <>
        <header>
            <div>
                <NavLink to="/">AdishReactQuery</NavLink>
                <ul>
                    <li>
                        <NavLink to="/">Home-Page</NavLink>
                    </li>
                    <li>
                        <NavLink to="/trad">FetchOld</NavLink>
                    </li>
                    <li>
                        <NavLink to="/rq">FetchRq</NavLink>
                    </li>
                </ul>
            </div>
        </header>
        </>
    )
}