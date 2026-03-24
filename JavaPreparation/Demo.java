import java.util.Scanner;
class Calucator{
    public int result(int n1, int n2){
        return n1+n2;
    }
}

public class Demo{
    public static void main(String A[]){
        Scanner s=new Scanner(System.in);
         int a=s.nextInt();
         int b=s.nextInt();

         Calucator calc=new Calucator();
         int result=calc.result(a,b);
      System.out.print(result);


    }
}