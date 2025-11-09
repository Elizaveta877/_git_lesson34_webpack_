import Post from '@models/post'
import '@css/style.css'
import data from '@assets/fonts/data'
import logo from '@assets/favicon.png'
import xml from '@assets/fonts/data.xml'
import $ from 'jquery'



const post = new Post('Webpack Post Title', logo )

$('pre').html(post.toString());
console.log('JSON data:', data)


console.log ('Logo', logo)

console.log('XML data:', xml)