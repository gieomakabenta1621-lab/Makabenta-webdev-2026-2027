export default function Button({children,variant='default',className='',...props}){return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>}
