public class tree {
    public static void main(String[] args) {
        BST b=new BST();
        b.insert(5);
        b.insert(3);
        b.insert(4);
        b.insert(8);
        b.insert(6);
        b.insert(2);
        b.inorder(b.root);
    }
}
class node{
    int data;
    node left;   
    node right;
    node(int data){
        this.data=data;
        this.left=null;
        this.right=null;
    }
}
class BST{
    node root=null;
    public void inorder(node root){
        if(root==null) return;
        inorder(root.left);
        System.out.print(root.data + " ");
        inorder(root.right);
    }
    public void insert(int val){
        node newnode=new node(val);
        if(root==null){
            root=newnode;

        }else{
            node current=root;
            node parent;
            while(true){
                parent=current;
                if(val<current.data){
                    current=current.left;
                    if(current==null){
                        parent.left=newnode;
                        break;
                    }
                }else if (val>current.data){
                    current=current.right;
                    if(current==null){
                        parent.right=newnode;
                        break;
                    }

                }
            }

        }
    }
}