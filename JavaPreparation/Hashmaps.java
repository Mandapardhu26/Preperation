import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Hashmaps{

public static void  main(String A[]){

    Map<String,Integer> marks=new HashMap<>();   
    marks.put("pardhu",30);
    marks.put("deepak",30);
    marks.put("suahma",100);

    marks.forEach((key,value) ->
             System.out.println(key+":"+ value)
    );

    List<String> names=new ArrayList<>();
    names.add("pardhu");
    names.add("sushma");
    names.add("deepak");
    names.remove("sushma");
    System.out.print(names);
       
 }
}

