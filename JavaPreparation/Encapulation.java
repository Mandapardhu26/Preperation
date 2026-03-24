
class person{
     private String name="sushma";
      private int Age=20;
     public person(String name,int Age) {
        this.name=name;
        this.Age=Age;
     }
public int getAge(){
           return Age;
      }
// public void  setAge(int age){
//     this.age=age;
//    }
public String getName(){
    return name;
   }
// public void setName(String name){
//     this.name=name;
// }
   
}
public class Encapulation{
    public static void main(String A[]){

          person pardhu =new person("pardhu",20) ;
        //  pardhu.setName("pardhu");
        //  pardhu.setAge(20);

         System.out.print(pardhu.getName()+":"+pardhu.getAge());

    }
}