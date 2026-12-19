print("**********Online Exam System**********")

r=0
w=0
at=0
ut=0

print("(Que:1) 5*2=?")
print("(a)8 (b)9 (c)10 (d)skip)")
ch=str(input("Enter your choice= "))

if ch=='d':
   ut=ut+1
   
elif ch=='c':
     r=r+1
     at=at+1

else:
     w=w+1
     at=at+1
   
print("(Que:2) 5*2-2=?")
print("(a)8 (b)9 (c)10 (d)skip)")
ch=str(input("Enter your choice= "))

if ch=='d':
   ut=ut+1
   
elif ch=='a':
     r=r+1
     at=at+1

else:
     w=w+1
     at=at+1


print("(Que:3) 75*2=?")
print("(a)180 (b)150 (c)100 (d)skip)")
ch=str(input("Enter your choice= "))

if ch=='d':
   ut=ut+1
   
elif ch=='b':
     r=r+1
     at=at+1

else:
     w=w+1
     at=at+1


print("(Que:4) 55+20=?")
print("(a)85 (b)90 (c)75 (d)skip)")
ch=str(input("Enter your choice= "))

if ch=='d':
   ut=ut+1
   
elif ch=='c':
     r=r+1
     at=at+1

else:
     w=w+1
     at=at+1


print("(Que:5) 5+2+6+7=?")
print("(a)20 (b)19 (c)21 (d)skip)")
ch=str(input("Enter your choice= "))

if ch=='d':
   ut=ut+1
   
elif ch=='a':
     r=r+1
     at=at+1

else:
     w=w+1
     at=at+1

print("attend answer=",at)
print("unattend answer=",ut)
print("right answer=",r)
print("wrong answer=",w)

print("total marks=",5*5)
print("cutoff marks=",w*2)
print("obt marks=",(r*5)-(w*2))
     


 

 
