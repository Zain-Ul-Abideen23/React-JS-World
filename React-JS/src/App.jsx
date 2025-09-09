import Header from "./Header.jsx"
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";

function App(){
                 // Here in return, we can give only one tag
                // So for multiple tags, we need empty tags inside our fragments will place
  return(
    <>     
    <Footer/>                
    <Header/>                   
    <Food/>                  
    <Footer/>
    
    </>
  );   // remove the footer as it's just for example of ** 1 **
}
// Here inside return of App.jsx , we write function(components) name as tag.. as written.

export default App

// "  **1** BEST OF React Is its REUASABiLiTY of Components**  " 