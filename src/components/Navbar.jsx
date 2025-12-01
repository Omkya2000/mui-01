import { AppBar,Toolbar,Button,IconButton } from "@mui/material";
import Brightness4  from "@mui/icons-material/Brightness4";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { ColorModeContext } from "../context/ThemeMode";


export default function NavBar(){
    const {toggleColorMode}=useContext(ColorModeContext);

    return(
        <AppBar position="static">
            <Toolbar>
                <Button color="inherit" component={Link} to='/'>Home</Button>
                <Button color="inherit" component={Link} to='/todos'>Todos</Button>
                <Button color="inherit" component={Link} to='/posts'>Posts</Button>
                <Button color="inherit" component={Link} to='/performance'>Performance</Button>

                <IconButton sx={{marginLeft:"auto"}} color="inherit" onClick={toggleColorMode}>
                    <Brightness4/>
                </IconButton>
            </Toolbar>
        </AppBar>
    )
}