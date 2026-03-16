import AlertButton from "./AlertButton"

const ToolBar = () =>  {
    const buttons = [
        {id:1 , message: 'Upload button used!', children: 'Upload File' },
        {id:2 , message: 'Play button used!!', children: 'Share Document' },
        {id:3 , message : 'Setting button used!', children : 'Settings'},
        {id:4, message : 'this is a test component being used' , children:'test button'},
    ];
    return (
        <div className="toolbar" style={{ display: 'flex', gap: '10px', padding: '20px' }}>
            {buttons.map((button,index) => (
                <AlertButton
                    key= {button.id || index }
                    message={button.message}
                >
                {button.children}
                </AlertButton>
                ))
            }
        </div>
        
    )

}

export default ToolBar;