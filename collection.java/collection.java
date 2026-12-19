import java.util.*;
class Main{
    public static void main(String[] args) {
        List<Integer> list=new ArrayList<>();

        list.add(10);
        list.add(20);
        list.add(30);
        list.add(1, 15);

        list.remove(0);
        list.remove(Integer.valueOf(30));
        System.out.println(list);
    }
}