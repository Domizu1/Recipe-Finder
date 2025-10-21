import logoRecipe from '../assets/logo-recipe.png';

function Navbar() {
  return (
        <div className='flex justify-between items-center border-b-2 border-[#dfe6e2]'>
            <img src={logoRecipe} alt="logo" className='h-[40px] w-[260px] mt-[26px] mb-[26px] ml-[60px] gap-10' />
            <ul className='flex gap-15  mt-[32.5px] mb-[32.5px] mr-[320px] ml-[230px] tracking-[1px] text#163A34 font-semibold text-[18px]'>
                <li>Home</li>
                <li>About</li>
                <li>Recipes</li>
            </ul>
            <button className='mr-[60px] mt-[20px] mb-[20px] bg-[#163A34] text-white rounded-xl w-[167px] h-[52px] flex items-center justify-center font-semibold text-[18px]'>Browse Recipes</button>
        </div>
    

  );
}

export default Navbar;