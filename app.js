{\rtf1\ansi\ansicpg1252\cocoartf2818
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const times=[\
"8:00 AM",\
"10:00 AM",\
"2:00 PM",\
"6:00 PM",\
"8:00 PM"\
]\
\
let select=document.getElementById("time")\
\
times.forEach(t=>\{\
let option=document.createElement("option")\
option.text=t\
select.add(option)\
\})\
\
function submitBooking()\{\
\
let name=document.getElementById("name").value\
let phone=document.getElementById("phone").value\
let email=document.getElementById("email").value\
let date=document.getElementById("date").value\
let time=document.getElementById("time").value\
let venue=document.getElementById("venue").value\
\
let booking=\{\
name,\
phone,\
email,\
date,\
time,\
venue\
\}\
\
let bookings=JSON.parse(localStorage.getItem("bookings")||"[]")\
\
let conflict=bookings.find(b=>b.date===date && b.time===time)\
\
if(conflict)\{\
alert("This time slot is already booked.")\
return\
\}\
\
bookings.push(booking)\
\
localStorage.setItem("bookings",JSON.stringify(bookings))\
\
sendWhatsApp(booking)\
\
alert("Booking successful!")\
\
\}\
\
function sendWhatsApp(b)\{\
\
let msg=`Tennis Booking\
\
Name: $\{b.name\}\
Phone: $\{b.phone\}\
Email: $\{b.email\}\
\
Date: $\{b.date\}\
Time: $\{b.time\}\
Venue: $\{b.venue\}`\
\
let url="https://wa.me/6738777151?text="+encodeURIComponent(msg)\
\
window.open(url)\
\
\}}