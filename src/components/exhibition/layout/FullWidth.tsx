interface FullWidthProps{

    children:React.ReactNode;

}

export default function FullWidth({

    children

}:FullWidthProps){

    return(

        <div className="full-width">

            {children}

        </div>

    );

}