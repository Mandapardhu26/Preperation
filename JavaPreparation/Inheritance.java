class calc{
     public int add(int a,int b){
        return a+b;
     }
     public int sub(int a,int b){
        return a-b;
     }
}
class AdvCalc extends calc{
      public int multiple(int a,int b){
        return a*b;
      }
      public int divi(int a,int b){
        return a/b;
      }
}


public class Inheritance{
 public static void main(String A[]){
    
    AdvCalc cal=new AdvCalc();
      System.out.println(cal.multiple(2,3)+" "+cal.divi(2,3));
      System.out.print(cal.add(2,3)+" "+cal.sub(2,3));

 }

}