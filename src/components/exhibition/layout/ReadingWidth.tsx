interface ReadingWidthProps{

    children:React.ReactNode;

}

export default function ReadingWidth({

    children

}:ReadingWidthProps){

    return(

        <div className="reading-width">

            {children}

        </div>

    );

}