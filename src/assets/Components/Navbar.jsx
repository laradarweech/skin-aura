import {Link} from 'react-router-dom';

function Navbar(){
return(
    <nav className='navbar'>
        
            <h2 className='logo'>SkinAura</h2>
            <div className='search-box'>
                <input type="text" placeholder="Search..."/>
                <button type="button">Search</button>
            </div>
            <div>
                <ul>
                    <li>
                        <Link to='/'>Home</Link>
                    </li>
                    <li>
                        <Link to='/Tips'>Tips</Link>
                    </li><li>
                        <Link to='/Products'>Products</Link>
                    </li>
                    <li>
                        <Link to='/About'>About</Link>
                    </li>
                    <li>
                        <Link to='/Contact'>Contact</Link>
                    </li>
                </ul>
            </div>
    </nav>
);
}
export default Navbar