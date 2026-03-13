import { _decorator, Animation, Collider2D, Component, Contact2DType, director, Input, input, instantiate, Label, Node, Prefab, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('C1')
export class C1 extends Component {

    @property(Node) //导入箭靶节点
    Target_Node: Node = null
    @property(Prefab) //导入箭预制体节点
    Arrow_Prefab: Prefab = null
    @property(Node) //导入箭发射后节点
    Arrow_Top_Node: Node = null
    @property(Node) //导入提示框节点
    Tips_Node: Node = null
    @property(Label) //导入文本节点
    Tips_Label: Label = null
    @property(Label) //导入总数节点
    Tips_All_Label: Label = null
    @property(Label) //导入当前节点
    Tips_New_Label: Label = null
    @property(Animation) //导入当前节点
    Button_Animation: Animation = null

    Arrow_Node:Node = null //箭自身节点
    Angel = 0 //初始选择角度
    Angel_Speed = 50 //旋转速度
    Move = true // 开关
    All_Num = 3 //初始化总数量
    New_Num = 0 //初始化射入数量
    Up_Sw = true //更新数量开始

    protected onLoad(): void {
        input.on(Input.EventType.TOUCH_START, this.TOUCH_STARTL, this)
    }
    protected onDestroy(): void {
        input.off(Input.EventType.TOUCH_START, this.TOUCH_STARTL, this)
    }

    TOUCH_STARTL(){ //触摸开始执行函数
        const Arrow_Node = instantiate(this.Arrow_Prefab)
        Arrow_Node.setParent(this.Arrow_Top_Node)
        //Arrow_Node.setPosition(80.593, 135, 0)
        Arrow_Node.getComponent(Collider2D).on(Contact2DType.BEGIN_CONTACT, this.BEGIN_CONTACT, this)
        tween(Arrow_Node).to(0.1,{position:new Vec3(80.593, 135, 0)}).call(() =>{
            this.Arrow_To_Target(Arrow_Node) //回调函数
            Arrow_Node.getComponent(Collider2D).off(Contact2DType.BEGIN_CONTACT, this.BEGIN_CONTACT, this)
        }).start()
    }

    BEGIN_CONTACT(){ //碰撞触发
        this.Up_Sw = false
        this.Tips_UI(false)
    }

    Tips_UI(a){ //提示框函数    
        this.Move = false //触发停止
        input.off(Input.EventType.TOUCH_START, this.TOUCH_STARTL, this) //关闭触摸  
        this.Tips_Node.active = true
        this.Button_Animation.play('D') //播放D动画文件
        //this.Button_Animation.stop('D') //播放D动画文件
        if(!a){
            this.Tips_Label.string = '你失败了'
        }else{
            this.Tips_Label.string = '你成功了'
        }
    }

    Up_Num(){ //更新数量函数
        if(!this.Up_Sw){return} //更新开关状态
        this.New_Num ++
        this.Tips_New_Label.string = '当前：' + this.New_Num + ' 把'
        if(this.New_Num >= this.All_Num){
            this.Tips_UI(true)
        }
    }

    Arrow_To_Target(Arrow_Node){ //箭沾到靶上
        const World_pos = Arrow_Node.getWorldPosition() //获取世界左边
        Arrow_Node.setParent(this.Target_Node)     //获取父节点(
        Arrow_Node.setWorldPosition(World_pos)   //设置自身坐标
        Arrow_Node.angle = -this.Target_Node.angle //设置反向旋转
        this.Up_Num()
    }

    New_Game(){
        director.loadScene('C1') //加载场景
    }

    start() {
       this.Tips_All_Label.string = '目标：射入' + this.All_Num + ' 把宝剑'
       this.Tips_New_Label.string = '当前：' + this.New_Num + ' 把'
    }

    update(deltaTime: number) {
        if(!this.Move){return} //判断开关状态
        if(this.Angel >= 360){this.Angel = 0} //角度超过360 从0开始
        this.Angel += deltaTime * this.Angel_Speed //接受旋转角度（帧时间补偿）
        this.Target_Node.angle = this.Angel //改变旋转角度
    }
}


