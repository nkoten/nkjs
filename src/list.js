

let 
   _ = ( ...v ) => console.log( ...v )
   ,
   Header = s => `== [ ${ !s ? "Log" : s } ] \n==-==-==-==-==-==-==-==-==\n`
   ,
   Footer = () => `\n==-==-==-==-==-==-==-==-==\n`
   ,
   Log = props => _(
      Header( props?.label ),
      props.data,
      Footer()
   )
   ,
   list = [ ...Array( 3 ).keys() ]
;

_( "list: ", list );

_( "\nt: ", [ ...Array( 3 ) ] );

Log( {
   label: "List",
   data: [ ...Array( 3 ).keys() ]
} );



