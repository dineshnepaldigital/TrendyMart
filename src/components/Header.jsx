import { NavLink } from 'react-router';
import checkoutIcon from '../assets/add.png';

export default function Header() {
    return <header className='bg-blue-600 text-white p-4 flex justify-between item-center'>

        <NavLink to='/' className='hover:opacity-80 transition-opacity'>
            <h1 className='text-lg font-bold'>TrendyMart</h1>
        </NavLink>

        <NavLink to='/checkout' className='p-2 hover:bg-blue-700 transition-colors rounded-full'>
            <img src={checkoutIcon} alt='checkout' className='h-6 w-6'></img>
        </NavLink>

    </header>
}