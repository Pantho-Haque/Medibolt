```
so the idea behind my project is to store medical data of a patient and he can consult doctor and there has to be a hosputal entity who authors the doctors and provide diagnostics support as well ... 

in the implementation .. 
i have built a blockchain server with express ... its a basic js linkedlist type of server that only tracts the usefull events like login signup , update any kind of data in the database ... it will work as a activity log.. which is immutable, i will save all the blocks data into the database as well ... so that if server goes down .. it wont be a problem. i will have a web interface to see the updates on blockchain <concern- what will be the data format in each block ? make the format flexible so that i can easily make it visualize and help me to reach my goal>

for the authentication ... i have created another express server ... but here it is the main backend which will communicate with other services... like blockchain or databse or ipfs ... what ever it is ... in the auth technique... i have took user email and password ... with a random salt i put it on the pbkdf2 and make a hash from it ... then i feed it to the ecc to make a pair of keys ... now the keys will be stored in session and each data that is stored in the database will also be decrypted by the  public key ... as when we store them we will make them encrypted using private key ... i have planed not to save the eys to the database , only the salt will be saved . so that everytime user login theserver generates the key pair again and stores them in the session to maintain data communication <concrn- which data should i store other than personal info of a user ... like a doctors profile must be visible for a patients. and ask for the prescription. also i have. a plan to show the list of doctors under a hospital and the hospitals also have the  ability to authorize a doctor , so i need a complete database schema that will help me to understand the flow of data i should implement on my system. for now only think every user only has their name and nothing else , i will replicate them lates... you just think about the data encryption and decryption mechanism which key or how the values will be stored will encryption and on what way i can retrieev them back even if i dont have doctors public key >
```

```
table user{
 id: int *
 name: string
 type :[pat,doc,hos]
 salt :string
}
table patient{
 id : int -> user.id
 name : string
}
table doctor{
 id : int -> user.id
 hospital_id:int ->hospital.id
 authorized:bool
 speciality:string
 profile: publicinfoObj
}
table hospital{
 id : int -> user.id
 name:string
}
table docAuthorize{
 hospital_id:int ->hospital.id
 doctor_id:int -> doctor.id
status: [active,revoked]
updated_at : time
}
table prescription{
 id : int *
 patient_id: int ->patient.id
 hospital_id:int ->hospital.id
 doctor_id:int -> doctor.id
 prescriotion: string
 created_at: time
 is_encrypted:bool
}

```