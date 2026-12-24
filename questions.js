// 嵌入式系统原理与设计 分章作业题库
// 来源：嵌入式系统原理与设计_分章作业题.md（第1~11章，每章5单选+5填空+5判断+2简答）
// 共187题：choice 55、fill 55、judge 55、code(简答) 22；无多选题
// 解析说明：复杂/原理/计算类题目附简短解析，简单概念题解析为“略”
// 用法：与高中刷题酱 app.js 配套，将本文件替换/重命名为 questions.js（原文件先备份），或把 index.html 中的 questions.js 引用改成本文件名
window.BIOLOGY_QUESTIONS = [
  {
    "id": "emb1",
    "chapter": "第1章 嵌入式系统概述",
    "type": "choice",
    "question": "根据IEEE（国际电气和电子工程师协会）的定义，嵌入式系统是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "除通用PC机和服务器之外的一切计算机系统"
      },
      {
        "key": "B",
        "text": "\"控制、监视或者辅助设备、机器和车间运行的装置\""
      },
      {
        "key": "C",
        "text": "把CPU、RAM、ROM、I/O集成在一个芯片上的微型计算机系统"
      },
      {
        "key": "D",
        "text": "以应用为中心、软件硬件可裁剪的专用计算机系统"
      }
    ],
    "answerKey": "B",
    "answer": "B. \"控制、监视或者辅助设备、机器和车间运行的装置\"\n解析：略"
  },
  {
    "id": "emb2",
    "chapter": "第1章 嵌入式系统概述",
    "type": "choice",
    "question": "世界上第一台\"可编程\"电子计算机是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "ENIAC"
      },
      {
        "key": "B",
        "text": "IBM System/360"
      },
      {
        "key": "C",
        "text": "图灵机"
      },
      {
        "key": "D",
        "text": "深蓝"
      }
    ],
    "answerKey": "A",
    "answer": "A. ENIAC\n解析：略"
  },
  {
    "id": "emb3",
    "chapter": "第1章 嵌入式系统概述",
    "type": "choice",
    "question": "下列关于MCU与MPU的说法，正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "MCU处理能力强，可扩展更大的内存空间，主频、功耗、体积及价格相对较高"
      },
      {
        "key": "B",
        "text": "MPU体积小、功耗低、价格低廉，适合功能单一、耗电量低的产品"
      },
      {
        "key": "C",
        "text": "MCU把CPU、RAM、ROM、I/O、中断系统、定时器/计时器、各种功能外设集成在一个芯片上，俗称单片机"
      },
      {
        "key": "D",
        "text": "MPU是Micro Control Unit的缩写"
      }
    ],
    "answerKey": "C",
    "answer": "C. MCU把CPU、RAM、ROM、I/O、中断系统、定时器/计时器、各种功能外设集成在一个芯片上，俗称单片机\n解析：MCU（单片机）把CPU、存储器、外设集成在一颗芯片里，体积小、功耗低；MPU需外接存储，主频和性能高，适合复杂应用。"
  },
  {
    "id": "emb4",
    "chapter": "第1章 嵌入式系统概述",
    "type": "choice",
    "question": "嵌入式系统的开发流程，正确的顺序是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "需求分析→系统总体设计→系统软硬件设计→系统测试"
      },
      {
        "key": "B",
        "text": "系统总体设计→需求分析→系统软硬件设计→系统测试"
      },
      {
        "key": "C",
        "text": "需求分析→系统软硬件设计→系统总体设计→系统测试"
      },
      {
        "key": "D",
        "text": "系统软硬件设计→需求分析→系统测试→系统总体设计"
      }
    ],
    "answerKey": "A",
    "answer": "A. 需求分析→系统总体设计→系统软硬件设计→系统测试\n解析：略"
  },
  {
    "id": "emb5",
    "chapter": "第1章 嵌入式系统概述",
    "type": "choice",
    "question": "下列芯片中，属于MPU（嵌入式微处理器）而不属于MCU的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "STM32系列"
      },
      {
        "key": "B",
        "text": "80C51系列单片机"
      },
      {
        "key": "C",
        "text": "MSP430"
      },
      {
        "key": "D",
        "text": "飞思卡尔i.MX6"
      }
    ],
    "answerKey": "D",
    "answer": "D. 飞思卡尔i.MX6\n解析：略"
  },
  {
    "id": "emb6",
    "chapter": "第1章 嵌入式系统概述",
    "type": "fill",
    "question": "除通用PC机和服务器之外的一切计算机系统都可以叫嵌入式系统，其典型应用产品有智能手机、工业机器人、无人机、无人驾驶汽车、______、人工耳蜗等。",
    "answers": [
      "心电监护仪"
    ],
    "answer": "心电监护仪\n解析：略"
  },
  {
    "id": "emb7",
    "chapter": "第1章 嵌入式系统概述",
    "type": "fill",
    "question": "微机的硬件由CPU、存储器、______设备构成，各部件通过总线连接。",
    "answers": [
      "输入/输出"
    ],
    "answer": "输入/输出\n解析：略"
  },
  {
    "id": "emb8",
    "chapter": "第1章 嵌入式系统概述",
    "type": "fill",
    "question": "嵌入式系统可分为硬件层和软件层，硬件层通常由嵌入式微处理器、存储器、______、接口电路和外设组成。",
    "answers": [
      "各类总线"
    ],
    "answer": "各类总线\n解析：略"
  },
  {
    "id": "emb9",
    "chapter": "第1章 嵌入式系统概述",
    "type": "fill",
    "question": "嵌入式系统是\"以应用为中心、以计算机技术为基础，软件硬件可______，适应应用系统对功能、可靠性、成本、体积、功耗严格要求的专用计算机系统\"。",
    "answers": [
      "裁剪"
    ],
    "answer": "裁剪\n解析：略"
  },
  {
    "id": "emb10",
    "chapter": "第1章 嵌入式系统概述",
    "type": "fill",
    "question": "1950年图灵发表了题为《______》的论文，提出了\"图灵测试\"，为人工智能的建立奠定了基础。",
    "answers": [
      "机器能思考吗"
    ],
    "answer": "机器能思考吗\n解析：略"
  },
  {
    "id": "emb11",
    "chapter": "第1章 嵌入式系统概述",
    "type": "judge",
    "question": "嵌入式系统以应用为中心、软硬件可裁剪，这是它与通用PC机系统的重要区别之一。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb12",
    "chapter": "第1章 嵌入式系统概述",
    "type": "judge",
    "question": "ENIAC是世界上第一台\"冯·诺依曼体系结构\"的计算机。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：ENIAC是第一台“可编程”电子计算机，但不是冯·诺依曼结构；1949年才出现第一台冯·诺依曼体系结构计算机。"
  },
  {
    "id": "emb13",
    "chapter": "第1章 嵌入式系统概述",
    "type": "judge",
    "question": "MCU是Micro Control Unit（嵌入式微控制器）的缩写，俗称单片机。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb14",
    "chapter": "第1章 嵌入式系统概述",
    "type": "judge",
    "question": "智能手机、平板电脑、路由器、数码相机等产品通常采用MPU（嵌入式微处理器）。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb15",
    "chapter": "第1章 嵌入式系统概述",
    "type": "judge",
    "question": "嵌入式系统的开发只需要考虑器件选型和成本，不必考虑可靠性和抗干扰能力。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：略"
  },
  {
    "id": "emb16",
    "chapter": "第1章 嵌入式系统概述",
    "type": "code",
    "question": "什么是嵌入式系统？与通用PC机系统相比，嵌入式系统有哪些特点？",
    "answers": [
      "以应用为中心、以计算机技术为基础",
      "软硬件可裁剪的专用计算机系统",
      "对功能、可靠性、成本、体积、功耗要求严格"
    ],
    "answer": "参考答案：嵌入式系统是以应用为中心、以计算机技术为基础，软硬件可裁剪，适应应用系统对功能、可靠性、成本、体积、功耗严格要求的专用计算机系统；IEEE将其定义为\"控制、监视或者辅助设备、机器和车间运行的装置\"；泛在定义下，除通用PC机和服务器之外的一切计算机系统都可称为嵌入式系统。特点：以应用为中心、软硬件可裁剪、专用性强、对功能/可靠性/成本/体积/功耗要求严格。\n解析：略"
  },
  {
    "id": "emb17",
    "chapter": "第1章 嵌入式系统概述",
    "type": "code",
    "question": "简述嵌入式系统的组成（软、硬件各包含哪些部分）以及嵌入式系统的开发流程。",
    "answers": [
      "硬件：微处理器、存储器、总线、接口电路与外设",
      "软件：驱动程序、HAL层与应用软件",
      "流程：需求分析→系统总体设计→系统软硬件设计→系统测试"
    ],
    "answer": "参考答案：组成：硬件层由嵌入式微处理器、存储器、各类总线、接口电路和外设组成；软件层包括控制硬件的驱动（通过寄存器或库函数）和完成具体业务逻辑的应用软件，现代框架中还加入了HAL层。开发流程：需求分析→系统总体设计（器件选型、软硬件平台、操作系统、传感器、显示设备、联网、电源等）→系统软硬件设计→系统测试。\n解析：略"
  },
  {
    "id": "emb18",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "choice",
    "question": "下列特点中，属于哈佛体系结构的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "指令和数据统一编址，指向同一个存储器的不同物理位置"
      },
      {
        "key": "B",
        "text": "指令存储器和数据存储器独立编址、独立访问，使用两条独立总线与CPU交换信息"
      },
      {
        "key": "C",
        "text": "指令和数据放在同一个存储器中，不能同时既取指令又取数据"
      },
      {
        "key": "D",
        "text": "典型代表是Intel的X86系列"
      }
    ],
    "answerKey": "B",
    "answer": "B. 指令存储器和数据存储器独立编址、独立访问，使用两条独立总线与CPU交换信息\n解析：略"
  },
  {
    "id": "emb19",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "choice",
    "question": "采用小端模式时，32位数据0x12345678存放在地址0x8000～0x8003，则0x8000单元中存放的数据是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "0x12"
      },
      {
        "key": "B",
        "text": "0x34"
      },
      {
        "key": "C",
        "text": "0x56"
      },
      {
        "key": "D",
        "text": "0x78"
      }
    ],
    "answerKey": "D",
    "answer": "D. 0x78\n解析：小端模式低字节放低地址：0x78→0x8000，0x56→0x8001，0x34→0x8002，0x12→0x8003。"
  },
  {
    "id": "emb20",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "choice",
    "question": "关于Cortex-M3内核，下列说法错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "基于ARMv7-M体系结构设计，是32位的处理器内核"
      },
      {
        "key": "B",
        "text": "采用基于哈佛结构的三级流水线内核"
      },
      {
        "key": "C",
        "text": "拥有独立的数据总线和指令总线，总的寻址空间为4GB"
      },
      {
        "key": "D",
        "text": "不具备嵌套向量中断控制器（NVIC）"
      }
    ],
    "answerKey": "D",
    "answer": "D. 不具备嵌套向量中断控制器（NVIC）\n解析：Cortex-M3内核集成了NVIC（嵌套向量中断控制器），所以D说“不具备”是错误的。"
  },
  {
    "id": "emb21",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "choice",
    "question": "ARM公司的主要商业模式是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "自己设计IC、自己生产芯片、自己销售"
      },
      {
        "key": "B",
        "text": "只负责设计IC并出售设计IP，把设计IP授权给其他半导体厂商生产芯片"
      },
      {
        "key": "C",
        "text": "只做芯片封装和测试"
      },
      {
        "key": "D",
        "text": "只提供软件开发工具"
      }
    ],
    "answerKey": "B",
    "answer": "B. 只负责设计IC并出售设计IP，把设计IP授权给其他半导体厂商生产芯片\n解析：略"
  },
  {
    "id": "emb22",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "choice",
    "question": "以STM32F103C8T6为例，型号中的\"8\"表示（ ）。",
    "options": [
      {
        "key": "A",
        "text": "芯片有48个管脚"
      },
      {
        "key": "B",
        "text": "64K字节的Flash"
      },
      {
        "key": "C",
        "text": "采用LQFP封装"
      },
      {
        "key": "D",
        "text": "工作温度范围为-40～+85℃"
      }
    ],
    "answerKey": "B",
    "answer": "B. 64K字节的Flash\n解析：STM32型号中该位是Flash容量代码：6=32K、8=64K、B=128K、C=256K字节等。"
  },
  {
    "id": "emb23",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "fill",
    "question": "冯·诺依曼结构的计算机由运算器、控制器、存储器、输入设备和输出设备五大部件组成，由于指令和数据放在同一个存储器中，因此不能同时既______又______。",
    "answers": [
      "取指令",
      "取数据"
    ],
    "answer": "1. 取指令\n2. 取数据\n解析：略"
  },
  {
    "id": "emb24",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "fill",
    "question": "Cortex-M3内核可支持256种异常和中断，其中中断编号1～15为______，大于等于16的则全是外部中断，共240个。",
    "answers": [
      "系统异常"
    ],
    "answer": "系统异常\n解析：略"
  },
  {
    "id": "emb25",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "fill",
    "question": "STM32F10x芯片中，USART2、USART3、SPI2、USB、CAN、DAC等挂接在______总线上，其频率最高为36MHz。",
    "answers": [
      "APB1"
    ],
    "answer": "APB1\n解析：略"
  },
  {
    "id": "emb26",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "fill",
    "question": "Cortex-M3采用存储器与I/O设备统一编址的方式，其总的寻址空间为______GB。",
    "answers": [
      "4"
    ],
    "answer": "4\n解析：略"
  },
  {
    "id": "emb27",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "fill",
    "question": "总线带宽＝总线宽度×总线频率/______，单位为MBps。",
    "answers": [
      "8"
    ],
    "answer": "8\n解析：总线宽度是bit，除以8换算成字节（B），所以带宽=宽度×频率/8，单位MBps。"
  },
  {
    "id": "emb28",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "judge",
    "question": "哈佛结构中数据和指令分别存储在两个独立的存储器中，可以同时存取，比冯·诺依曼结构更易实现指令流水。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb29",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "judge",
    "question": "在大端模式下，数据的高字节存放在内存低地址处，数据的低字节存放在内存高地址处。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb30",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "judge",
    "question": "RISC指令长度统一、每条指令只做一个简单操作，CPU解码速度快，天然适配流水线并行执行。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb31",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "judge",
    "question": "CISC指令长度固定，解码时不需要额外时间拆解操作，硬件控制逻辑简单。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：RISC指令定长、解码快、硬件简单；CISC指令长度不固定，解码复杂、控制逻辑复杂，说反了。"
  },
  {
    "id": "emb32",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "judge",
    "question": "在STM32F103系列中，当BOOT0=1、BOOT1=1时，芯片从用户闪存Flash启动。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：BOOT0=0从用户Flash启动；BOOT0=1、BOOT1=0从系统存储器启动；BOOT0=1、BOOT1=1从内置SRAM启动。"
  },
  {
    "id": "emb33",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "code",
    "question": "简述冯·诺依曼结构与哈佛结构的主要区别。",
    "answers": [
      "冯诺依曼统一编址，哈佛独立编址",
      "哈佛用两条独立总线，可同时取指取数",
      "冯诺依曼共用存储器，不易实现指令流水"
    ],
    "answer": "参考答案：冯·诺依曼结构：计算机由运算器、控制器、存储器、输入设备和输出设备五大部件组成，指令地址和数据地址指向同一个存储器的不同物理位置，统一编址、宽度相同，指令和数据放在同一个存储器中，不能同时既取指令又取数据。哈佛结构：指令存储器和数据存储器独立编址、独立访问，数据和指令分别存储在两个独立的存储器中，使用两条独立的总线分别与CPU交换信息，数据和指令的存储可以同时进行，容易实现指令流水。\n解析：答题抓三点对比：存储器编址、总线数量、能否同时取指和取数据（能否流水）。"
  },
  {
    "id": "emb34",
    "chapter": "第2章 ARM芯片及体系架构介绍",
    "type": "code",
    "question": "简述ARM公司的商业模式，并列举两家获得ARM授权的中国厂商。",
    "answers": [
      "ARM只设计并出售IP授权，不自己生产芯片",
      "把设计IP授权给其他半导体厂商生产芯片",
      "中国授权厂商：华为海思、全志、瑞芯微"
    ],
    "answer": "参考答案：ARM之前半导体厂商多是自行设计、生产并销售芯片；ARM只负责设计IC，出售设计IP（一套完整的设计文件），自己不生产芯片，而是把设计IP授权给其他半导体厂商生产，严格说ARM并不是一家半导体厂商。中国的授权厂商有华为海思、全志、瑞芯微等。\n解析：略"
  },
  {
    "id": "emb35",
    "chapter": "第3章 STM32微控制器",
    "type": "choice",
    "question": "下列不属于嵌入式软件开发方式的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "基于寄存器开发（汇编语言）"
      },
      {
        "key": "B",
        "text": "基于CMSIS固件库开发（C语言）"
      },
      {
        "key": "C",
        "text": "基于μC/OS操作系统开发（C语言）"
      },
      {
        "key": "D",
        "text": "基于HTML5网页开发"
      }
    ],
    "answerKey": "D",
    "answer": "D. 基于HTML5网页开发\n解析：略"
  },
  {
    "id": "emb36",
    "chapter": "第3章 STM32微控制器",
    "type": "choice",
    "question": "CMSIS的含义是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Cortex Microcontroller Software Interface Standard（Cortex微控制器软件接口标准）"
      },
      {
        "key": "B",
        "text": "Common Microcontroller Instruction Set"
      },
      {
        "key": "C",
        "text": "Cortex Memory Protection Standard"
      },
      {
        "key": "D",
        "text": "Chip Multi-Processor System"
      }
    ],
    "answerKey": "A",
    "answer": "A. Cortex Microcontroller Software Interface Standard（Cortex微控制器软件接口标准）\n解析：略"
  },
  {
    "id": "emb37",
    "chapter": "第3章 STM32微控制器",
    "type": "choice",
    "question": "关于STM32F103C8T6的芯片资源，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "基于32位Cortex-M3内核，带64K字节闪存，工作电压3.3V"
      },
      {
        "key": "B",
        "text": "只有1个定时器和1个12位ADC"
      },
      {
        "key": "C",
        "text": "工作电压为5V"
      },
      {
        "key": "D",
        "text": "只有21个I/O口"
      }
    ],
    "answerKey": "A",
    "answer": "A. 基于32位Cortex-M3内核，带64K字节闪存，工作电压3.3V\n解析：略"
  },
  {
    "id": "emb38",
    "chapter": "第3章 STM32微控制器",
    "type": "choice",
    "question": "STM32的时钟源中，用于给独立看门狗提供时钟的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "HSI（8MHz内部高速时钟）"
      },
      {
        "key": "B",
        "text": "HSE（8MHz外部高速时钟）"
      },
      {
        "key": "C",
        "text": "LSI（约40kHz内部低速时钟）"
      },
      {
        "key": "D",
        "text": "LSE（32.768kHz外部低速时钟）"
      }
    ],
    "answerKey": "C",
    "answer": "C. LSI（约40kHz内部低速时钟）\n解析：IWDG要求主时钟失效时仍能工作，因此用独立的LSI（内部约40kHz RC振荡器）提供时钟。"
  },
  {
    "id": "emb39",
    "chapter": "第3章 STM32微控制器",
    "type": "choice",
    "question": "STM32时钟系统中，APB2为高速总线，其最高频率为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "8MHz"
      },
      {
        "key": "B",
        "text": "36MHz"
      },
      {
        "key": "C",
        "text": "48MHz"
      },
      {
        "key": "D",
        "text": "72MHz"
      }
    ],
    "answerKey": "D",
    "answer": "D. 72MHz\n解析：略"
  },
  {
    "id": "emb40",
    "chapter": "第3章 STM32微控制器",
    "type": "fill",
    "question": "STM32F103C8T6共有37个I/O口，所有I/O口可以映像到______个外部中断，几乎所有端口均可容忍5V信号。",
    "answers": [
      "16"
    ],
    "answer": "16\n解析：外部中断线EXTI0~EXTI15按“引脚编号”复用，16组引脚各对应一条EXTI线，所以是16个外部中断。"
  },
  {
    "id": "emb41",
    "chapter": "第3章 STM32微控制器",
    "type": "fill",
    "question": "系统时钟SYSCLK有三个来源：HSI、PLL和______。",
    "answers": [
      "HSE"
    ],
    "answer": "HSE\n解析：略"
  },
  {
    "id": "emb42",
    "chapter": "第3章 STM32微控制器",
    "type": "fill",
    "question": "外接32.768kHz晶振、专为RTC（实时时钟）设计的时钟源是______。",
    "answers": [
      "LSE"
    ],
    "answer": "LSE\n解析：略"
  },
  {
    "id": "emb43",
    "chapter": "第3章 STM32微控制器",
    "type": "fill",
    "question": "Keil中固定的四层项目树为Project→______→Group→File。",
    "answers": [
      "Target"
    ],
    "answer": "Target\n解析：略"
  },
  {
    "id": "emb44",
    "chapter": "第3章 STM32微控制器",
    "type": "fill",
    "question": "STM32的PLL是______（写中文名称）倍频输出，可以把HSI或HSE的频率倍频到更高（如72MHz）。",
    "answers": [
      "锁相环"
    ],
    "answer": "锁相环\n解析：略"
  },
  {
    "id": "emb45",
    "chapter": "第3章 STM32微控制器",
    "type": "judge",
    "question": "Keil.STM32F1xx_DFP.2.3.0.pack是针对STM32F1系列芯片的固件库。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb46",
    "chapter": "第3章 STM32微控制器",
    "type": "judge",
    "question": "在STM32中，外设不需要使能时钟即可正常工作。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：STM32外设默认无时钟，必须先用RCC使能对应总线时钟，并选对总线（APB1或APB2）。"
  },
  {
    "id": "emb47",
    "chapter": "第3章 STM32微控制器",
    "type": "judge",
    "question": "HSI是内部高速时钟，由芯片自带的RC振荡器产生，频率为8MHz，不需要外部电路。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb48",
    "chapter": "第3章 STM32微控制器",
    "type": "judge",
    "question": "HSE接外部晶振（8MHz），精度高、稳定性强，常用于主系统时钟。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb49",
    "chapter": "第3章 STM32微控制器",
    "type": "judge",
    "question": "STM32中AHB是外围总线，APB是高级高性能总线。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：AHB是高级高性能总线（连CPU、DMA、存储器），APB是外围总线（连外设），两者写反了。"
  },
  {
    "id": "emb50",
    "chapter": "第3章 STM32微控制器",
    "type": "code",
    "question": "简述嵌入式软件开发的常用方式及其特点。",
    "answers": [
      "基于寄存器（汇编）与基于CMSIS固件库（C）",
      "基于μC/OS实时操作系统开发（C）",
      "基于mbed平台开发（C++）"
    ],
    "answer": "参考答案：①基于寄存器开发（汇编语言）；②基于CMSIS固件库开发（C语言），CMSIS是Cortex-M处理器系列与供应商无关的硬件抽象层；③基于μC/OS操作系统开发（C语言），μC/OS-II是可移植、可固化、可裁剪、占先式多任务实时内核，源代码开放；④基于mbed操作系统开发（C++），mbed是面向ARM处理器的原型开发平台，包括软件库（SDK）、硬件参考设计（HDK）、在线工具（Web）三部分。\n解析：略"
  },
  {
    "id": "emb51",
    "chapter": "第3章 STM32微控制器",
    "type": "code",
    "question": "简述STM32F10x时钟系统中的五个时钟源，以及系统时钟SYSCLK的来源。",
    "answers": [
      "五个时钟源：HSI、HSE、LSI、LSE、PLL",
      "SYSCLK来源：HSI、PLL、HSE",
      "APB1最高36MHz，APB2最高72MHz"
    ],
    "answer": "参考答案：五个时钟源：HSI（内部高速时钟，8MHz RC振荡器，精度低，适合快速启动或备用）、HSE（外部高速时钟，接8MHz晶振，精度高、稳定性强）、LSI（内部低速时钟，约40kHz RC振荡器，用于独立看门狗和低功耗计时）、LSE（外部低速时钟，接32.768kHz晶振，专为RTC设计）、PLL（锁相环倍频输出）。系统时钟SYSCLK有三个来源：HSI、PLL、HSE。几个重要时钟为SYSCLK、AHB、APB1（低速36M）、APB2（高速72M）和PLL。\n解析：按“高速/低速/倍频”分类记五个时钟源，SYSCLK的来源就是HSI、PLL、HSE三者。"
  },
  {
    "id": "emb52",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "choice",
    "question": "安装Keil5时，用于导入STM32F1系列标准外设固件库的文件是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "mdk528a.exe"
      },
      {
        "key": "B",
        "text": "Keil.STM32F1xx_DFP.2.3.0.pack"
      },
      {
        "key": "C",
        "text": "st-link_v2_usbdriver.exe"
      },
      {
        "key": "D",
        "text": "LED.uvprojx"
      }
    ],
    "answerKey": "B",
    "answer": "B. Keil.STM32F1xx_DFP.2.3.0.pack\n解析：略"
  },
  {
    "id": "emb53",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "choice",
    "question": "在\"Options for Target\"界面的C/C++分页中，Define一栏应填写（ ）。",
    "options": [
      {
        "key": "A",
        "text": "STM32F103C8"
      },
      {
        "key": "B",
        "text": "STM32F10X_MD,USE_STDPERIPH_DRIVER"
      },
      {
        "key": "C",
        "text": "CMSIS,Startup"
      },
      {
        "key": "D",
        "text": "User"
      }
    ],
    "answerKey": "B",
    "answer": "B. STM32F10X_MD,USE_STDPERIPH_DRIVER\n解析：略"
  },
  {
    "id": "emb54",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "choice",
    "question": "新建项目时，在\"Select Device...\"对话框中选择的芯片型号是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "STM32F103C8"
      },
      {
        "key": "B",
        "text": "STM32F103ZET6"
      },
      {
        "key": "C",
        "text": "STM32F407"
      },
      {
        "key": "D",
        "text": "STM8S"
      }
    ],
    "answerKey": "A",
    "answer": "A. STM32F103C8\n解析：略"
  },
  {
    "id": "emb55",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "choice",
    "question": "在\"Manage Runtime Environment...\"对话框中，建议选择的运行时环境是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "CMSIS→CORE、Device→Startup"
      },
      {
        "key": "B",
        "text": "User→File"
      },
      {
        "key": "C",
        "text": "ADC→DMA"
      },
      {
        "key": "D",
        "text": "RTOS→Kernel"
      }
    ],
    "answerKey": "A",
    "answer": "A. CMSIS→CORE、Device→Startup\n解析：略"
  },
  {
    "id": "emb56",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "choice",
    "question": "将编译好的程序下载（烧录）到MCU中，应点击的按钮是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Build"
      },
      {
        "key": "B",
        "text": "Rebuild"
      },
      {
        "key": "C",
        "text": "Load"
      },
      {
        "key": "D",
        "text": "Debug"
      }
    ],
    "answerKey": "C",
    "answer": "C. Load\n解析：略"
  },
  {
    "id": "emb57",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "fill",
    "question": "打开LED.uvprojx后要先______，注意不能有错误产生，然后再下载程序。",
    "answers": [
      "编译"
    ],
    "answer": "编译\n解析：略"
  },
  {
    "id": "emb58",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "fill",
    "question": "在项目树的第三层建立______文件夹，用于存放主程序。",
    "answers": [
      "User"
    ],
    "answer": "User\n解析：略"
  },
  {
    "id": "emb59",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "fill",
    "question": "安装STLink驱动程序需要运行______（写文件名）。",
    "answers": [
      "st-link_v2_usbdriver.exe"
    ],
    "answer": "st-link_v2_usbdriver.exe\n解析：略"
  },
  {
    "id": "emb60",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "fill",
    "question": "从0开始构建第一个项目时，新建工程的菜单路径为Project→______。",
    "answers": [
      "New uVersion Project"
    ],
    "answer": "New uVersion Project\n解析：略"
  },
  {
    "id": "emb61",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "fill",
    "question": "将编译好的程序下载（烧录）至MCU中，点击______按钮即可。",
    "answers": [
      "Load"
    ],
    "answer": "Load\n解析：略"
  },
  {
    "id": "emb62",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "judge",
    "question": "导入标准外设固件库时，直接双击Keil.STM32F1xx_DFP.2.3.0.pack也可以安装。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb63",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "judge",
    "question": "安装STLink驱动并连接烧写器后，可以在设备管理器中看到Virtual COM Port等虚拟串口。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb64",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "judge",
    "question": "编译工程时可以存在错误，只要不点击下载按钮就没问题。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：略"
  },
  {
    "id": "emb65",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "judge",
    "question": "新建项目时需要在项目树的第三层建立User文件夹来存放主程序。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb66",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "judge",
    "question": "构建项目时，Options中的Define一栏可以不填，程序也能正常编译运行。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：略"
  },
  {
    "id": "emb67",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "code",
    "question": "请写出从0开始构建第一个Keil工程的主要步骤（至少5步）。",
    "answers": [
      "New uVersion Project并选STM32F103C8",
      "运行环境选CMSIS CORE与Device Startup",
      "Define填STM32F10X_MD,USE_STDPERIPH_DRIVER并建User文件夹编译烧录"
    ],
    "answer": "参考答案：①打开Keil，菜单Project→New uVersion Project，指定目录保存项目；②在\"Select Device...\"对话框中选择芯片型号STM32F103C8；③在\"Manage Runtime Environment...\"中选择CMSIS→CORE、Device→Startup；④在\"Options for Target\"的C/C++分页中填写Define为\"STM32F10X_MD,USE_STDPERIPH_DRIVER\"，并把要引用的外部代码加入Include Path；⑤在项目树第三层建立User文件夹存放主程序；⑥编写main程序（如点亮LED）；⑦编译、烧录程序（点击Load按钮）。\n解析：略"
  },
  {
    "id": "emb68",
    "chapter": "第4章 STM32库函数及程序开发（创建第一个项目）",
    "type": "code",
    "question": "简述安装Keil5开发环境的主要步骤。",
    "answers": [
      "运行mdk528a.exe并导入STM32F1xx_DFP固件库",
      "License Management生成注册码完成注册",
      "安装st-link_v2_usbdriver.exe并连接开发板烧录验证"
    ],
    "answer": "参考答案：①安装MDK程序（运行mdk528a.exe），在Pack Installer中通过File→Import导入Keil.STM32F1xx_DFP.2.3.0.pack固件库，并通过File→License Management获取CID、生成注册码完成注册；②导入标准外设固件库（也可双击.pack文件安装）；③安装STLink驱动程序（st-link_v2_usbdriver.exe）；④连接STLink与开发板；⑤打开示例工程编译、烧录LED程序验证环境。\n解析：略"
  },
  {
    "id": "emb69",
    "chapter": "第5章 GPIO接口",
    "type": "choice",
    "question": "关于GPIO，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "GPIO是General Purpose Input Output的缩写，即通用输入输出接口"
      },
      {
        "key": "B",
        "text": "该芯片的GPIO分为PA、PB、PC、PD四组，每组8个引脚"
      },
      {
        "key": "C",
        "text": "GPIO只能作输入，不能作输出"
      },
      {
        "key": "D",
        "text": "开发板上共有32个IO口"
      }
    ],
    "answerKey": "A",
    "answer": "A. GPIO是General Purpose Input Output的缩写，即通用输入输出接口\n解析：略"
  },
  {
    "id": "emb70",
    "chapter": "第5章 GPIO接口",
    "type": "choice",
    "question": "需要外接上拉电阻、自身只能拉低电平、高电平靠外部上拉提供的输出模式是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "通用推挽输出"
      },
      {
        "key": "B",
        "text": "通用开漏输出"
      },
      {
        "key": "C",
        "text": "复用推挽输出"
      },
      {
        "key": "D",
        "text": "模拟输入"
      }
    ],
    "answerKey": "B",
    "answer": "B. 通用开漏输出\n解析：开漏输出高电平时为高阻态，自身拉不出高电平，必须靠外部上拉电阻提供高电平。"
  },
  {
    "id": "emb71",
    "chapter": "第5章 GPIO接口",
    "type": "choice",
    "question": "一般用于标准通讯协议（如IIC、USART等）的输入模式是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "上拉输入"
      },
      {
        "key": "B",
        "text": "下拉输入"
      },
      {
        "key": "C",
        "text": "浮空输入"
      },
      {
        "key": "D",
        "text": "模拟输入"
      }
    ],
    "answerKey": "C",
    "answer": "C. 浮空输入\n解析：略"
  },
  {
    "id": "emb72",
    "chapter": "第5章 GPIO接口",
    "type": "choice",
    "question": "使用GPIO时，首先需要调用的函数是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "GPIO_Init"
      },
      {
        "key": "B",
        "text": "RCC_APB2PeriphClockCmd"
      },
      {
        "key": "C",
        "text": "GPIO_SetBits"
      },
      {
        "key": "D",
        "text": "GPIO_ReadInputDataBit"
      }
    ],
    "answerKey": "B",
    "answer": "B. RCC_APB2PeriphClockCmd\n解析：STM32外设默认无时钟，须先RCC_APB2PeriphClockCmd开时钟，再调用GPIO_Init初始化。"
  },
  {
    "id": "emb73",
    "chapter": "第5章 GPIO接口",
    "type": "choice",
    "question": "下列函数中，用于读取指定引脚输入数据的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "GPIO_SetBits"
      },
      {
        "key": "B",
        "text": "GPIO_ReadInputDataBit"
      },
      {
        "key": "C",
        "text": "GPIO_ResetBits"
      },
      {
        "key": "D",
        "text": "GPIO_WriteBit"
      }
    ],
    "answerKey": "B",
    "answer": "B. GPIO_ReadInputDataBit\n解析：略"
  },
  {
    "id": "emb74",
    "chapter": "第5章 GPIO接口",
    "type": "fill",
    "question": "GPIO分为PA、PB、PC、PD四组，每组16个引脚，编为______。",
    "answers": [
      "Px0~Px15"
    ],
    "answer": "Px0~Px15\n解析：略"
  },
  {
    "id": "emb75",
    "chapter": "第5章 GPIO接口",
    "type": "fill",
    "question": "上拉输入（IPU）是把信号钳制在高电平，即默认为______电平。",
    "answers": [
      "高"
    ],
    "answer": "高\n解析：略"
  },
  {
    "id": "emb76",
    "chapter": "第5章 GPIO接口",
    "type": "fill",
    "question": "下拉输入（IPD）是把信号钳制在低电平，即默认为______电平。",
    "answers": [
      "低"
    ],
    "answer": "低\n解析：略"
  },
  {
    "id": "emb77",
    "chapter": "第5章 GPIO接口",
    "type": "fill",
    "question": "模拟输入（GPIO_Mode_AIN）关闭了______触发器，把电压信号传送到片上外设模块（如ADC）采集。",
    "answers": [
      "施密特"
    ],
    "answer": "施密特\n解析：略"
  },
  {
    "id": "emb78",
    "chapter": "第5章 GPIO接口",
    "type": "fill",
    "question": "GPIO初始化时，GPIO_Mode_Out_PP表示______输出（写中文名称）。",
    "answers": [
      "通用推挽"
    ],
    "answer": "通用推挽\n解析：略"
  },
  {
    "id": "emb79",
    "chapter": "第5章 GPIO接口",
    "type": "judge",
    "question": "推挽输出的低电平是0V，高电平是3.3V，可以直接驱动功耗不大的数字器件。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb80",
    "chapter": "第5章 GPIO接口",
    "type": "judge",
    "question": "开漏输出既可以直接输出高电平，也可以直接输出低电平。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：开漏输出只能拉低；输出“1”时引脚为高阻态，高电平要外部上拉电阻提供。"
  },
  {
    "id": "emb81",
    "chapter": "第5章 GPIO接口",
    "type": "judge",
    "question": "浮空输入模式是指信号进入芯片内部后，既没有接上拉电阻也没有接下拉电阻。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb82",
    "chapter": "第5章 GPIO接口",
    "type": "judge",
    "question": "GPIO寄存器由触发器组合构成，一个触发器可以存储1位二进制代码，32位为一组。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb83",
    "chapter": "第5章 GPIO接口",
    "type": "judge",
    "question": "使用GPIO前不必使能时钟，直接初始化引脚即可。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：所有GPIO挂在APB2上，使用前先调用RCC_APB2PeriphClockCmd使能时钟。"
  },
  {
    "id": "emb84",
    "chapter": "第5章 GPIO接口",
    "type": "code",
    "question": "简述GPIO的四种输入模式和四种输出模式，并各举一个适用场合。",
    "answers": [
      "输入：上拉、下拉、浮空、模拟输入",
      "输出：通用推挽、通用开漏、复用推挽、复用开漏",
      "开漏只能拉低需外部上拉，推挽可输出高低电平"
    ],
    "answer": "参考答案：输入模式：上拉输入（默认为高电平，用于按键等场合，避免引脚出现未知状态）、下拉输入（默认为低电平）、浮空输入（一般不接上下拉，用于IIC、USART等标准通讯协议）、模拟输入（关闭施密特触发器，把电压信号送片上外设，如ADC采集）。输出模式：通用推挽输出（可输出高、低电平，用于0V/3.3V场合，直接驱动功耗不大的数字器件）、通用开漏输出（只能拉低，高电平靠外部上拉，用于电平不匹配或I2C/SMBus双向总线通讯）、复用推挽输出、复用开漏输出（用于复用功能，如串口通讯）。\n解析：略"
  },
  {
    "id": "emb85",
    "chapter": "第5章 GPIO接口",
    "type": "code",
    "question": "简述使用库函数方式配置并使用GPIO的步骤。",
    "answers": [
      "RCC_APB2PeriphClockCmd使能GPIO时钟",
      "设置GPIO_InitTypeDef后调用GPIO_Init",
      "用GPIO_SetBits/ReadInputDataBit等函数读写"
    ],
    "answer": "参考答案：①调用RCC_APB2PeriphClockCmd激活对应GPIO时钟（72M）；②设置GPIO_InitTypeDef结构体（GPIO_Pin、GPIO_Mode、GPIO_Speed）；③调用GPIO_Init初始化IO引脚；④调用读写函数读写数据（如GPIO_SetBits、GPIO_ResetBits、GPIO_ReadInputDataBit等）。\n解析：记四步口诀：开时钟（RCC）→配结构体（引脚/模式/速度）→初始化（GPIO_Init）→读写。"
  },
  {
    "id": "emb86",
    "chapter": "第6章 STM32中断",
    "type": "choice",
    "question": "中断的三要素不包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "NVIC中断向量表"
      },
      {
        "key": "B",
        "text": "中断栈"
      },
      {
        "key": "C",
        "text": "中断服务子程序"
      },
      {
        "key": "D",
        "text": "DMA控制器"
      }
    ],
    "answerKey": "D",
    "answer": "D. DMA控制器\n解析：略"
  },
  {
    "id": "emb87",
    "chapter": "第6章 STM32中断",
    "type": "choice",
    "question": "用来保存相应中断服务程序的入口地址、中断产生时程序跳转到对应内存地址的表，称为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "中断向量表"
      },
      {
        "key": "B",
        "text": "中断栈"
      },
      {
        "key": "C",
        "text": "中断服务子程序"
      },
      {
        "key": "D",
        "text": "中断优先级寄存器"
      }
    ],
    "answerKey": "A",
    "answer": "A. 中断向量表\n解析：略"
  },
  {
    "id": "emb88",
    "chapter": "第6章 STM32中断",
    "type": "choice",
    "question": "在STM32F103处理器中，外部中断控制器EXTI由19个通道组成，其中EXTI17连接的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "GPIO引脚"
      },
      {
        "key": "B",
        "text": "PVD（可编程电压检测器）"
      },
      {
        "key": "C",
        "text": "RTC（实时时钟）"
      },
      {
        "key": "D",
        "text": "USB唤醒事件"
      }
    ],
    "answerKey": "C",
    "answer": "C. RTC（实时时钟）\n解析：EXTI通道映射记规律：0~15接GPIO的16个引脚，16接PVD、17接RTC闹钟、18接USB唤醒、19接以太网唤醒。"
  },
  {
    "id": "emb89",
    "chapter": "第6章 STM32中断",
    "type": "choice",
    "question": "EXTI_Trigger_Falling表示中断触发方式为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "上升沿触发"
      },
      {
        "key": "B",
        "text": "下降沿触发"
      },
      {
        "key": "C",
        "text": "双边沿触发"
      },
      {
        "key": "D",
        "text": "高电平触发"
      }
    ],
    "answerKey": "B",
    "answer": "B. 下降沿触发\n解析：略"
  },
  {
    "id": "emb90",
    "chapter": "第6章 STM32中断",
    "type": "choice",
    "question": "关于NVIC，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "NVIC的全称是Nested vectored interrupt controller，即嵌套向量中断控制器"
      },
      {
        "key": "B",
        "text": "STM32的NVIC是Cortex-M3的NVIC的一个子集"
      },
      {
        "key": "C",
        "text": "STM32对中断进行分组管理，优先级用4位寄存器保存，分为占先式优先级和副优先级"
      },
      {
        "key": "D",
        "text": "以上说法都正确"
      }
    ],
    "answerKey": "D",
    "answer": "D. 以上说法都正确\n解析：略"
  },
  {
    "id": "emb91",
    "chapter": "第6章 STM32中断",
    "type": "fill",
    "question": "中断栈的特点是______（填\"后进先出\"或\"先进先出\"），用于保存中断前程序的数据和内存地址。",
    "answers": [
      "后进先出"
    ],
    "answer": "后进先出\n解析：略"
  },
  {
    "id": "emb92",
    "chapter": "第6章 STM32中断",
    "type": "fill",
    "question": "中断嵌套是指中断系统正在执行一个中断服务时，有另一个______更高的中断提出中断请求，于是暂时终止当前较低级别的中断服务，转去处理更高级别的中断。",
    "answers": [
      "优先级"
    ],
    "answer": "优先级\n解析：略"
  },
  {
    "id": "emb93",
    "chapter": "第6章 STM32中断",
    "type": "fill",
    "question": "STM32F103中，EXTI0至EXTI15分别对应GPIOx_Pin_0至______。",
    "answers": [
      "GPIOx_Pin_15"
    ],
    "answer": "GPIOx_Pin_15\n解析：略"
  },
  {
    "id": "emb94",
    "chapter": "第6章 STM32中断",
    "type": "fill",
    "question": "EXTI18连接到______唤醒事件。",
    "answers": [
      "USB"
    ],
    "answer": "USB\n解析：略"
  },
  {
    "id": "emb95",
    "chapter": "第6章 STM32中断",
    "type": "fill",
    "question": "编写外部中断程序时，中断响应函数名称固定、必须与中断线对应，处理完成后要调用______函数清除中断标志位。",
    "answers": [
      "EXTI_ClearITPendingBit"
    ],
    "answer": "EXTI_ClearITPendingBit\n解析：标志位不清，中断退出后仍会被认为“有中断未处理”而反复进入服务函数。"
  },
  {
    "id": "emb96",
    "chapter": "第6章 STM32中断",
    "type": "judge",
    "question": "中断是指CPU在执行当前程序时，出现某种状况使CPU停止当前程序，转去执行处理紧急事务的另一段程序，处理结束后再返回原来暂停的程序继续执行。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb97",
    "chapter": "第6章 STM32中断",
    "type": "judge",
    "question": "STM32的NVIC是Cortex-M3内核中NVIC的超集，功能比内核中的NVIC更多。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：STM32只使用内核NVIC的一部分功能，是它的子集而不是超集。"
  },
  {
    "id": "emb98",
    "chapter": "第6章 STM32中断",
    "type": "judge",
    "question": "STM32中断向量表中0～15号内核异常是不可编辑的。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb99",
    "chapter": "第6章 STM32中断",
    "type": "judge",
    "question": "在STM32F103中，每个GPIO引脚都可以成为中断源。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb100",
    "chapter": "第6章 STM32中断",
    "type": "judge",
    "question": "中断响应函数可以定义在main()函数内部。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：中断响应函数是硬件按固定向量地址调用的入口，必须定义在main之外，函数名也不能改。"
  },
  {
    "id": "emb101",
    "chapter": "第6章 STM32中断",
    "type": "code",
    "question": "什么是中断？什么是中断嵌套？",
    "answers": [
      "中断是暂停当前程序去处理紧急事务再返回",
      "中断嵌套是高优先级中断打断低优先级服务",
      "处理完高优先级后返回被中断的服务程序继续执行"
    ],
    "answer": "参考答案：中断：CPU在执行当前程序时系统出现了某种状况，使得CPU必须停止当前程序，而去执行另一段程序来处理出现的紧急事务，处理结束后CPU再返回到原先暂停的程序继续执行，这个过程称为中断。中断嵌套：中断系统正在执行一个中断服务时，有另一个优先级更高的中断提出中断请求，这时会暂时终止当前正在执行的级别较低的中断源的服务程序，去处理级别更高的中断源，待处理完毕，再返回到被中断了的中断服务程序继续执行。\n解析：略"
  },
  {
    "id": "emb102",
    "chapter": "第6章 STM32中断",
    "type": "code",
    "question": "简述使用EXTI外部中断的步骤。",
    "answers": [
      "初始化按键GPIO并使能AFIO时钟、配置EXTI映射",
      "NVIC配置中断优先级分组并初始化",
      "在main之外按固定函数名写服务函数并清标志位"
    ],
    "answer": "参考答案：①初始化键盘上的独立按键（GPIO）；②初始化外部中断（使能AFIO时钟、配置EXTI_InitTypeDef、GPIO_EXTILineConfig）；③配置中断向量表（NVIC_PriorityGroupConfig、NVIC_InitTypeDef、NVIC_Init）；④编写中断响应函数（定义在main之外，函数名固定且与中断线对应，如EXTI9_5_IRQHandler）；⑤在中断响应函数中清除中断标志（EXTI_ClearITPendingBit），等待下一次中断。\n解析：比GPIO初始化多三件事：开AFIO时钟并映射中断线、配NVIC优先级、按固定函数名写服务函数并清标志。"
  },
  {
    "id": "emb103",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "choice",
    "question": "波特率（Baudrate）表示（ ）。",
    "options": [
      {
        "key": "A",
        "text": "每秒钟传输的二进制位数"
      },
      {
        "key": "B",
        "text": "每秒钟传输的码元个数"
      },
      {
        "key": "C",
        "text": "每秒钟传输的字节数"
      },
      {
        "key": "D",
        "text": "系统时钟频率"
      }
    ],
    "answerKey": "B",
    "answer": "B. 每秒钟传输的码元个数\n解析：波特率单位是Baud（码元/秒）；二进制信号1个码元=1bit，数值才等于比特率，定义不同。"
  },
  {
    "id": "emb104",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "choice",
    "question": "UART帧格式中，双方通讯前需要约定的参数不包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "波特率"
      },
      {
        "key": "B",
        "text": "数据位的位数"
      },
      {
        "key": "C",
        "text": "停止位的位数"
      },
      {
        "key": "D",
        "text": "时钟极性"
      }
    ],
    "answerKey": "D",
    "answer": "D. 时钟极性\n解析：UART是异步通信、无时钟线，只需约定波特率、数据位、停止位、校验位；时钟极性是SPI的参数。"
  },
  {
    "id": "emb105",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "choice",
    "question": "下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "并行通信传输速度慢，且线路长度不受限制"
      },
      {
        "key": "B",
        "text": "串行通信每次传输一个位元数据，并连续进行"
      },
      {
        "key": "C",
        "text": "UART是通用同步收发器"
      },
      {
        "key": "D",
        "text": "USART只能用于异步通信"
      }
    ],
    "answerKey": "B",
    "answer": "B. 串行通信每次传输一个位元数据，并连续进行\n解析：略"
  },
  {
    "id": "emb106",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "choice",
    "question": "STM32F103RBT6中，USART1的TX、RX引脚分别是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "PA2、PA3"
      },
      {
        "key": "B",
        "text": "PA9、PA10"
      },
      {
        "key": "C",
        "text": "PB10、PB11"
      },
      {
        "key": "D",
        "text": "PA4、PA5"
      }
    ],
    "answerKey": "B",
    "answer": "B. PA9、PA10\n解析：略"
  },
  {
    "id": "emb107",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "choice",
    "question": "大容量STM32F10x系列芯片中，USART1接口的通信速率可达（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1.5Mbit/s"
      },
      {
        "key": "B",
        "text": "2.25Mbit/s"
      },
      {
        "key": "C",
        "text": "4.5Mbit/s"
      },
      {
        "key": "D",
        "text": "18Mbit/s"
      }
    ],
    "answerKey": "C",
    "answer": "C. 4.5Mbit/s\n解析：USART1挂在APB2（最高72MHz）上，按16倍过采样计算：72MHz/16=4.5Mbit/s。"
  },
  {
    "id": "emb108",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "fill",
    "question": "半双工通信是指数据可以双向传输，但同一时刻只能向______传输。",
    "answers": [
      "一个方向"
    ],
    "answer": "一个方向\n解析：略"
  },
  {
    "id": "emb109",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "fill",
    "question": "RS232典型的\"波特率\"是300、1200、2400、9600、______、38400、115200等。",
    "answers": [
      "19200"
    ],
    "answer": "19200\n解析：略"
  },
  {
    "id": "emb110",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "fill",
    "question": "大容量STM32F10x系列芯片包含3个______和2个UART。",
    "answers": [
      "USART"
    ],
    "answer": "USART\n解析：略"
  },
  {
    "id": "emb111",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "fill",
    "question": "在STM32F103RBT6中，USART2的TX、RX引脚分别为______、______。",
    "answers": [
      "PA2",
      "PA3"
    ],
    "answer": "1. PA2\n2. PA3\n解析：略"
  },
  {
    "id": "emb112",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "fill",
    "question": "使用USART2时，使能时钟的函数为RCC_APB1PeriphClockCmd(RCC_APB1Periph_USART2, ENABLE)；若改用USART1，其时钟挂在______总线上。",
    "answers": [
      "APB2"
    ],
    "answer": "APB2\n解析：略"
  },
  {
    "id": "emb113",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "judge",
    "question": "异步通信中，发送端可以在任意时刻开始发送字符，但必须在每一个字符的开始和结束处加上开始位和停止位。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：异步通信没有时钟线，靠每字符前后的起始位和停止位让接收端重新同步。"
  },
  {
    "id": "emb114",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "judge",
    "question": "UART没有时钟信号，因此双方通讯前要先约定波特率、数据位的位数、停止位的位数和有无校验位。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb115",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "judge",
    "question": "串行通信每次传输多个位元数据，速度比并行通信快。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：串行每次只传1个位元，理论上速度比多位同时传的并行通信慢，但距离远、线少、抗干扰好。"
  },
  {
    "id": "emb116",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "judge",
    "question": "USART接口具有硬件的CTS和RTS信号管理，所有USART接口都可以使用DMA操作。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb117",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "judge",
    "question": "在STM32中，USART2和USART3挂接在APB2总线上。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：总线挂载记对应：USART1在APB2，USART2/3及UART4/5在APB1（低速总线，最高36MHz）。"
  },
  {
    "id": "emb118",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "code",
    "question": "简述串行通信与并行通信的区别，以及全双工、半双工和单工的区别。",
    "answers": [
      "串行逐位传输，并行多位同时传输",
      "全双工可同时双向，半双工同一时刻只能一个方向",
      "单工只能固定朝一个方向传输"
    ],
    "answer": "参考答案：并行通信是多比特数据同时通过并行线传送，传输速度大大提高，但线路长度受限，长度增加会引入干扰、容易出错；串行通信是在总线或数据通道上每次传输一个位元数据，并连续进行该过程。全双工可同时双向传输；半双工可双向传输，但同一时刻只能向一个方向传输；单工只能单向传输。\n解析：略"
  },
  {
    "id": "emb119",
    "chapter": "第7章 串行通信（串口通信）",
    "type": "code",
    "question": "简述使用USART进行串口通信的主要步骤。",
    "answers": [
      "TX复用推挽输出，RX浮空输入",
      "USART_Init配置参数并USART_Cmd使能，NVIC配优先级",
      "用USART_SendData/ReceiveData并重写中断响应函数"
    ],
    "answer": "参考答案：①查开发板原理图确定使用哪个USART；②初始化所用的GPIO引脚（TX配为复用推挽输出，RX配为浮空输入）；③串口的初始化（USART_Init配置波特率、数据位、停止位、校验位、流控制和收发模式，使能中断，USART_Cmd使能外设）；④串口中断优先级的定义（NVIC配置）；⑤调用发送函数USART_SendData、接收函数USART_ReceiveData；⑥重写中断响应函数（如USART2_IRQHandler）。\n解析：关键是GPIO复用配置（TX复用推挽、RX浮空输入）和USART参数初始化两步，中断收发再配NVIC。"
  },
  {
    "id": "emb120",
    "chapter": "第8章 定时器原理及应用",
    "type": "choice",
    "question": "STM32F103RBT6芯片中，高级定时器是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "TIM1"
      },
      {
        "key": "B",
        "text": "TIM2"
      },
      {
        "key": "C",
        "text": "TIM3"
      },
      {
        "key": "D",
        "text": "TIM4"
      }
    ],
    "answerKey": "A",
    "answer": "A. TIM1\n解析：略"
  },
  {
    "id": "emb121",
    "chapter": "第8章 定时器原理及应用",
    "type": "choice",
    "question": "高级定时器相比通用定时器增加的功能是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "带死区插入的PWM输出和刹车信号输入"
      },
      {
        "key": "B",
        "text": "16位计数器"
      },
      {
        "key": "C",
        "text": "4个独立通道"
      },
      {
        "key": "D",
        "text": "1～65535可选的预分频器"
      }
    ],
    "answerKey": "A",
    "answer": "A. 带死区插入的PWM输出和刹车信号输入\n解析：略"
  },
  {
    "id": "emb122",
    "chapter": "第8章 定时器原理及应用",
    "type": "choice",
    "question": "引入死区时间（Dead Time）的主要目的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "提高PWM输出频率"
      },
      {
        "key": "B",
        "text": "防止互补PWM的高低桥两个开关同时导通造成短路"
      },
      {
        "key": "C",
        "text": "增大输出占空比"
      },
      {
        "key": "D",
        "text": "减小定时器功耗"
      }
    ],
    "answerKey": "B",
    "answer": "B. 防止互补PWM的高低桥两个开关同时导通造成短路\n解析：MOSFET关断有延迟，插入死区让上管彻底关断后再开下管，避免桥臂直通短路。"
  },
  {
    "id": "emb123",
    "chapter": "第8章 定时器原理及应用",
    "type": "choice",
    "question": "设MCU时钟为72MHz，示例程序中TIM_Prescaler=7200-1、TIM_Period=10000-1，则定时器中断频率为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1Hz"
      },
      {
        "key": "B",
        "text": "10Hz"
      },
      {
        "key": "C",
        "text": "100Hz"
      },
      {
        "key": "D",
        "text": "1kHz"
      }
    ],
    "answerKey": "A",
    "answer": "A. 1Hz\n解析：中断频率=时钟频率/(预分频值×计数周期值)=72MHz/(7200×10000)=1Hz。"
  },
  {
    "id": "emb124",
    "chapter": "第8章 定时器原理及应用",
    "type": "choice",
    "question": "关于看门狗，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "独立看门狗使用APB1时钟，时钟更精确，有中断"
      },
      {
        "key": "B",
        "text": "独立看门狗使用内部独立的40kHz RC振荡器提供时钟，可运行在停机和待机模式，没有中断"
      },
      {
        "key": "C",
        "text": "窗口看门狗使用独立时钟，时钟不够精确，没有中断"
      },
      {
        "key": "D",
        "text": "看门狗的作用是提高程序的运行速度"
      }
    ],
    "answerKey": "B",
    "answer": "B. 独立看门狗使用内部独立的40kHz RC振荡器提供时钟，可运行在停机和待机模式，没有中断\n解析：略"
  },
  {
    "id": "emb125",
    "chapter": "第8章 定时器原理及应用",
    "type": "fill",
    "question": "STM32F103RBT6包含1个高级定时器、______个普通定时器（TIM2、TIM3、TIM4）。",
    "answers": [
      "3"
    ],
    "answer": "3\n解析：略"
  },
  {
    "id": "emb126",
    "chapter": "第8章 定时器原理及应用",
    "type": "fill",
    "question": "通用定时器的16位计数器具有向上、向下和______三种计数模式。",
    "answers": [
      "向上再向下或中央对齐"
    ],
    "answer": "向上再向下或中央对齐\n解析：略"
  },
  {
    "id": "emb127",
    "chapter": "第8章 定时器原理及应用",
    "type": "fill",
    "question": "独立看门狗基于______位的递减计数器和8位的预分频器。",
    "answers": [
      "12"
    ],
    "answer": "12\n解析：略"
  },
  {
    "id": "emb128",
    "chapter": "第8章 定时器原理及应用",
    "type": "fill",
    "question": "舵机控制一般使用50Hz的PWM信号（周期20ms），脉冲高电平宽度在______范围内变化以控制转角。",
    "answers": [
      "0.5ms～2.5ms或0.5ms~2.5ms或0.5~2.5ms或0.5～2.5ms"
    ],
    "answer": "0.5ms～2.5ms或0.5ms~2.5ms或0.5~2.5ms或0.5～2.5ms\n解析：略"
  },
  {
    "id": "emb129",
    "chapter": "第8章 定时器原理及应用",
    "type": "fill",
    "question": "当PWM脉冲的高电平宽度为1.5ms时，对应的舵机角度为______度。",
    "answers": [
      "90"
    ],
    "answer": "90\n解析：0.5ms对应0°、2.5ms对应180°，中点1.5ms正好对应90°。"
  },
  {
    "id": "emb130",
    "chapter": "第8章 定时器原理及应用",
    "type": "judge",
    "question": "通用定时器具有16位分频器，预分频系数为1～65535之间的任意整数。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb131",
    "chapter": "第8章 定时器原理及应用",
    "type": "judge",
    "question": "高级定时器可以当作通用定时器使用。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb132",
    "chapter": "第8章 定时器原理及应用",
    "type": "judge",
    "question": "CHxN互补输出通道既可以配置为PWM输出，也可以配置为定时器的输入捕获引脚。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：CHxN只是CHx的互补输出通道，没有独立输入捕获功能，不能当输入捕获引脚用。"
  },
  {
    "id": "emb133",
    "chapter": "第8章 定时器原理及应用",
    "type": "judge",
    "question": "独立看门狗使用独立时钟、不够精确、没有中断；窗口看门狗使用APB1时钟、时钟更精确、有中断。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb134",
    "chapter": "第8章 定时器原理及应用",
    "type": "judge",
    "question": "舵机PWM信号的高电平宽度越小，舵机的转角越大。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：舵机脉宽与转角单调对应：0.5ms→0°、1.5ms→90°、2.5ms→180°，脉宽越窄角度越小。"
  },
  {
    "id": "emb135",
    "chapter": "第8章 定时器原理及应用",
    "type": "code",
    "question": "什么是死区时间？为什么互补PWM输出需要设置死区时间？",
    "answers": [
      "死区是高低桥切换时插入的一段延迟",
      "防止两管同时导通短路、发热甚至烧毁器件"
    ],
    "answer": "参考答案：死区时间是在高低桥切换时插入的一段延迟，确保两端的MOSFET都有足够时间完全关闭后，才让另一端导通。实际功率电子电路中不存在理想开关，开关时间不是瞬时的，存在开通和关断延迟；如果两个互补PWM信号切换时没有延迟，高低桥的两个开关可能同时导通造成短路，导致严重的功耗、发热甚至烧毁元器件，因此需要设置死区时间。\n解析：略"
  },
  {
    "id": "emb136",
    "chapter": "第8章 定时器原理及应用",
    "type": "code",
    "question": "简述看门狗的作用，以及独立看门狗与窗口看门狗的区别。",
    "answers": [
      "看门狗超时未喂狗就复位MCU，防止死循环",
      "独立看门狗用40kHz内部RC时钟、无中断、可在停机待机运行",
      "窗口看门狗用APB1时钟、更精确、有中断"
    ],
    "answer": "参考答案：看门狗是一个定时计数器WDT，有一个输入（喂狗）和一个输出到MCU的RST端。MCU正常工作时每隔一段时间输出一个信号给WDT清零；程序出错时超过规定时间不喂狗，WDT超时就会给出复位信号使MCU复位，防止程序发生死循环（死机）。区别：独立看门狗IWDG使用独立时钟（内部独立的40kHz RC振荡器），不够精确，没有中断，可以运行在停机和待机模式；窗口看门狗WWDG使用APB1时钟，时钟更精确，有中断。\n解析：略"
  },
  {
    "id": "emb137",
    "chapter": "第9章 ADC原理及应用",
    "type": "choice",
    "question": "ADC是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "数字-模拟转换器"
      },
      {
        "key": "B",
        "text": "模拟-数字转换器"
      },
      {
        "key": "C",
        "text": "运算放大器"
      },
      {
        "key": "D",
        "text": "差分放大器"
      }
    ],
    "answerKey": "B",
    "answer": "B. 模拟-数字转换器\n解析：略"
  },
  {
    "id": "emb138",
    "chapter": "第9章 ADC原理及应用",
    "type": "choice",
    "question": "ADC的输入时钟由APB2的PCLK2提供（最大72MHz），其输入时钟不得超过（ ），因此分频后只能用12M和9M两种。",
    "options": [
      {
        "key": "A",
        "text": "14MHz"
      },
      {
        "key": "B",
        "text": "36MHz"
      },
      {
        "key": "C",
        "text": "72MHz"
      },
      {
        "key": "D",
        "text": "9MHz"
      }
    ],
    "answerKey": "A",
    "answer": "A. 14MHz\n解析：STM32F1的ADC时钟上限是14MHz；PCLK2=72MHz只能分频出12MHz（/6）或9MHz（/8）等不超过14MHz的值。"
  },
  {
    "id": "emb139",
    "chapter": "第9章 ADC原理及应用",
    "type": "choice",
    "question": "一个3.3V满刻度的12位ADC能分辨的输入电压变化最小值约为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "0.8057mV"
      },
      {
        "key": "B",
        "text": "3.3mV"
      },
      {
        "key": "C",
        "text": "1.61mV"
      },
      {
        "key": "D",
        "text": "0.1mV"
      }
    ],
    "answerKey": "A",
    "answer": "A. 0.8057mV\n解析：分辨率=量程/2的位数次方=3.3V/4096≈0.8057mV，即1个LSB对应的电压。"
  },
  {
    "id": "emb140",
    "chapter": "第9章 ADC原理及应用",
    "type": "choice",
    "question": "关于ADC的规则组与注入组，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "注入组优先级更高，触发时能暂停正在进行的规则组转换，完成后再恢复"
      },
      {
        "key": "B",
        "text": "规则组最多4个通道"
      },
      {
        "key": "C",
        "text": "注入组各通道共用一个ADC_DR寄存器"
      },
      {
        "key": "D",
        "text": "注入组可以产生DMA请求"
      }
    ],
    "answerKey": "A",
    "answer": "A. 注入组优先级更高，触发时能暂停正在进行的规则组转换，完成后再恢复\n解析：注入组像“中断”可抢占规则组转换；每个注入通道有独立的JDR寄存器，且不产生DMA请求。"
  },
  {
    "id": "emb141",
    "chapter": "第9章 ADC原理及应用",
    "type": "choice",
    "question": "在电子称案例中，与MCU采用2线串行数据通信、专为高精度电子秤设计的24位A/D转换器芯片是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "HX711"
      },
      {
        "key": "B",
        "text": "MAX232"
      },
      {
        "key": "C",
        "text": "ILI9341"
      },
      {
        "key": "D",
        "text": "CH340"
      }
    ],
    "answerKey": "A",
    "answer": "A. HX711\n解析：略"
  },
  {
    "id": "emb142",
    "chapter": "第9章 ADC原理及应用",
    "type": "fill",
    "question": "模拟信号是一类电平随着时间进行______变化的信号。",
    "answers": [
      "连续"
    ],
    "answer": "连续\n解析：略"
  },
  {
    "id": "emb143",
    "chapter": "第9章 ADC原理及应用",
    "type": "fill",
    "question": "ADC分辨率常用二进制位数表示，12位是指将输入最大电压分成______份。",
    "answers": [
      "4096"
    ],
    "answer": "4096\n解析：分辨率分数=2^位数=2^12=4096份，所以1个数字量对应满量程的1/4096。"
  },
  {
    "id": "emb144",
    "chapter": "第9章 ADC原理及应用",
    "type": "fill",
    "question": "STM32F1系列ADC的最快转换速度为1μs，即每秒______次。",
    "answers": [
      "100万或1000000或1M"
    ],
    "answer": "100万或1000000或1M\n解析：1秒÷1μs=10⁶次，即每秒100万次（1MSPS）。"
  },
  {
    "id": "emb145",
    "chapter": "第9章 ADC原理及应用",
    "type": "fill",
    "question": "读取可调电阻电压值的实验中，使用ADC1的通道10，其对应引脚为______。",
    "answers": [
      "PC0"
    ],
    "answer": "PC0\n解析：略"
  },
  {
    "id": "emb146",
    "chapter": "第9章 ADC原理及应用",
    "type": "fill",
    "question": "程序中电压与采样值的换算公式为 vol = cyz×______/______（单位mV）。",
    "answers": [
      "3300",
      "4096"
    ],
    "answer": "1. 3300\n2. 4096\n解析：满量程3.3V=3300mV对应数字量4096，按比例线性换算：电压(mV)=采样值×3300/4096。"
  },
  {
    "id": "emb147",
    "chapter": "第9章 ADC原理及应用",
    "type": "judge",
    "question": "ADC转换就是把模拟信号转换成数字信号；在A/D转换前，各种物理量必须经传感器转换成电压信号。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb148",
    "chapter": "第9章 ADC原理及应用",
    "type": "judge",
    "question": "ADC的转换结果只能以左对齐方式存储在16位数据寄存器中。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：ADC_DR为16位，12位结果可选左对齐（高位在前）或右对齐（默认常用）两种方式存放。"
  },
  {
    "id": "emb149",
    "chapter": "第9章 ADC原理及应用",
    "type": "judge",
    "question": "规则组所有通道共用1个ADC_DR寄存器，多通道时新数据会覆盖旧数据，通常要配合DMA及时搬走数据。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：规则组只有一个数据寄存器ADC_DR，多通道连续转换会互相覆盖，配DMA可在EOC时及时把数据搬走。"
  },
  {
    "id": "emb150",
    "chapter": "第9章 ADC原理及应用",
    "type": "judge",
    "question": "ADC采样一次的时间＝采样时间＋转换时间。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb151",
    "chapter": "第9章 ADC原理及应用",
    "type": "judge",
    "question": "注入组只支持单次转换，不支持连续循环。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb152",
    "chapter": "第9章 ADC原理及应用",
    "type": "code",
    "question": "简述ADC的主要性能指标。",
    "answers": [
      "分辨率（12位分成4096份）与精度",
      "量程与转换速率（最快1μs即每秒100万次）",
      "线性度、量化误差、偏移误差、满刻度误差"
    ],
    "answer": "参考答案：精度、分辨率（常用二进制位数表示，如12位指将输入最大电压分成4096份）；量程（能测量的电压范围）；转换速率（能重复进行数据转换的速度，即每秒转换的次数，STM32F1最快1μs即每秒100万次）；线性度（实际转换特性与理想直线的最大偏差）；量化误差；偏移误差（零值误差）；满刻度误差；绝对精度等。\n解析：略"
  },
  {
    "id": "emb153",
    "chapter": "第9章 ADC原理及应用",
    "type": "code",
    "question": "简述使用ADC进行采样转换的主要步骤。",
    "answers": [
      "开时钟、GPIO模拟输入、ADC初始化并配规则组通道",
      "ADC校准（前五步放在初始化中）",
      "采样时等待EOC标志再读取转换结果"
    ],
    "answer": "参考答案：①使能GPIO和ADC时钟；②初始化GPIO，引脚采用模拟输入；③初始化ADC，定义连续转换模式等；④定义规则组、使能ADC通道；⑤ADC校准；⑥采样（前五步放在初始化函数中，采样时等待EOC标志、读取转换结果）。读取可调电阻实验中，ADC结果按 vol = cyz×3300/4096 换算为电压值（mV）。\n解析：前五步属于初始化（时钟→模拟输入GPIO→ADC参数→规则组通道→校准），采样时循环等EOC再读结果。"
  },
  {
    "id": "emb154",
    "chapter": "第10章 DMA",
    "type": "choice",
    "question": "关于DMA技术，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "DMA的中文含义是直接内存访问，数据搬运工作交由DMA控制器完成，CPU不再参与"
      },
      {
        "key": "B",
        "text": "DMA传输过程中CPU必须全程参与数据的搬运"
      },
      {
        "key": "C",
        "text": "DMA控制器只能实现内存到内存的数据传输"
      },
      {
        "key": "D",
        "text": "DMA的优先级只能由硬件固定，不能通过软件设置"
      }
    ],
    "answerKey": "A",
    "answer": "A. DMA的中文含义是直接内存访问，数据搬运工作交由DMA控制器完成，CPU不再参与\n解析：略"
  },
  {
    "id": "emb155",
    "chapter": "第10章 DMA",
    "type": "choice",
    "question": "关于STM32F103RBT6的DMA资源，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "有2个DMA控制器，共12个通道"
      },
      {
        "key": "B",
        "text": "只有1个DMA控制器，编号为DMA1，共有7个通道"
      },
      {
        "key": "C",
        "text": "只有1个DMA控制器，共有16个通道"
      },
      {
        "key": "D",
        "text": "通道与外设之间的对应关系可以任意修改"
      }
    ],
    "answerKey": "B",
    "answer": "B. 只有1个DMA控制器，编号为DMA1，共有7个通道\n解析：略"
  },
  {
    "id": "emb156",
    "chapter": "第10章 DMA",
    "type": "choice",
    "question": "下列不属于DMA数据传输情况的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "外设到内存"
      },
      {
        "key": "B",
        "text": "内存到外设"
      },
      {
        "key": "C",
        "text": "内存到内存"
      },
      {
        "key": "D",
        "text": "CPU到内存"
      }
    ],
    "answerKey": "D",
    "answer": "D. CPU到内存\n解析：略"
  },
  {
    "id": "emb157",
    "chapter": "第10章 DMA",
    "type": "choice",
    "question": "关于DMA请求的优先权，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "软件可设置四级优先权：很高、高、中等、低；优先权相等时由硬件决定，请求0优先于请求1"
      },
      {
        "key": "B",
        "text": "优先权只能由硬件决定，不能软件设置"
      },
      {
        "key": "C",
        "text": "优先权只有高、低两级"
      },
      {
        "key": "D",
        "text": "优先权相等的请求同时发出时，编号越大越优先"
      }
    ],
    "answerKey": "A",
    "answer": "A. 软件可设置四级优先权：很高、高、中等、低；优先权相等时由硬件决定，请求0优先于请求1\n解析：优先权先比软件四级，平级再比硬件编号（请求0高于请求1），两级规则要按顺序理解。"
  },
  {
    "id": "emb158",
    "chapter": "第10章 DMA",
    "type": "choice",
    "question": "关于DMA_InitTypeDef初始化结构体，下列说法错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "DMA_DIR用于设置数据传输方向"
      },
      {
        "key": "B",
        "text": "DMA_BufferSize用于设置缓存的大小，单位为数据单位"
      },
      {
        "key": "C",
        "text": "DMA_M2M用于设置是否内存到内存传输，M2M时可以使用循环传递"
      },
      {
        "key": "D",
        "text": "DMA_Priority用于设置软件优先级"
      }
    ],
    "answerKey": "C",
    "answer": "C. DMA_M2M用于设置是否内存到内存传输，M2M时可以使用循环传递\n解析：循环传输（Circular）用于外设反复搬运，M2M内存到内存模式不支持循环模式，所以C说法错误。"
  },
  {
    "id": "emb159",
    "chapter": "第10章 DMA",
    "type": "fill",
    "question": "DMA的英文全称是Direct Memory Access，中文含义是______。",
    "answers": [
      "直接内存访问"
    ],
    "answer": "直接内存访问\n解析：略"
  },
  {
    "id": "emb160",
    "chapter": "第10章 DMA",
    "type": "fill",
    "question": "DMA的主要传输参数包括数据的源地址、数据传输位置的目标地址、数据传输量以及进行多少次传输的______。",
    "answers": [
      "传输模式"
    ],
    "answer": "传输模式\n解析：略"
  },
  {
    "id": "emb161",
    "chapter": "第10章 DMA",
    "type": "fill",
    "question": "STM32F103RBT6只有一个DMA控制器，编号为______，共有______个通道。",
    "answers": [
      "DMA1",
      "7"
    ],
    "answer": "1. DMA1\n2. 7\n解析：略"
  },
  {
    "id": "emb162",
    "chapter": "第10章 DMA",
    "type": "fill",
    "question": "由于DMA1挂载在AHB总线上，示例程序中使能DMA1时钟使用的是______函数。",
    "answers": [
      "RCC_AHBPeriphClockCmd"
    ],
    "answer": "RCC_AHBPeriphClockCmd\n解析：略"
  },
  {
    "id": "emb163",
    "chapter": "第10章 DMA",
    "type": "fill",
    "question": "可编程的数据传输数目最大为______。",
    "answers": [
      "65535"
    ],
    "answer": "65535\n解析：略"
  },
  {
    "id": "emb164",
    "chapter": "第10章 DMA",
    "type": "judge",
    "question": "DMA技术把数据搬运工作全部交给DMA控制器，CPU不再参与与数据搬运相关的事情，可以腾出CPU处理其他事务。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb165",
    "chapter": "第10章 DMA",
    "type": "judge",
    "question": "DMA只能实现内存到内存的数据传输，不能在外设与内存之间传输数据。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：DMA四种传输本质都是存储区域间的搬运，可以外设↔内存、内存↔内存，甚至外设↔外设。"
  },
  {
    "id": "emb166",
    "chapter": "第10章 DMA",
    "type": "judge",
    "question": "DMA每个通道都有3个事件标志（DMA半传输、DMA传输完成和DMA传输出错），这3个事件标志逻辑或成为一个单独的中断请求。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：三个标志逻辑“或”后共用1个中断入口，进中断后再判断具体是哪个标志置位。"
  },
  {
    "id": "emb167",
    "chapter": "第10章 DMA",
    "type": "judge",
    "question": "DMA的数据源和目标可以有不同的传输宽度（字节8b、半字16b、全字32b），但源地址和目标地址必须按数据传输宽度对齐。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb168",
    "chapter": "第10章 DMA",
    "type": "judge",
    "question": "使用ADC1配合DMA时，配置好DMA并调用DMA_Cmd使能通道后，无需再调用ADC_DMACmd即可实现ADC数据自动搬运。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：DMA_Cmd只开DMA这边；ADC的DMA请求要由ADC_DMACmd打开，否则ADC不会发出搬运请求。"
  },
  {
    "id": "emb169",
    "chapter": "第10章 DMA",
    "type": "code",
    "question": "简述什么是DMA技术，它有什么作用。",
    "answers": [
      "直接内存访问，搬运工作交给DMA控制器",
      "CPU不再参与搬运，可腾出CPU处理其他事务",
      "支持外设到内存、内存到外设、内存到内存等传输"
    ],
    "answer": "参考答案：DMA即直接内存访问（Direct Memory Access），是在设备和内存之间进行数据传输时，把数据搬运工作全部交给DMA控制器（副CPU）完成，CPU不再参与任何与数据搬运相关的事情，从而腾出CPU去处理其他事务。它去掉了传统数据传输需要CPU寄存器参与的环节，可实现外设到内存、内存到外设、内存到内存、外设到外设四种数据传输，其本质都是从内存的一个区域传输到另一区域。\n解析：略"
  },
  {
    "id": "emb170",
    "chapter": "第10章 DMA",
    "type": "code",
    "question": "简述在STM32中使用DMA把ADC1的转换结果搬运到内存变量的主要步骤。",
    "answers": [
      "RCC_AHBPeriphClockCmd开DMA1时钟并配置DMA_Init",
      "DMA_Cmd使能DMA1_Channel1通道",
      "必须再调用ADC_DMACmd激活ADC的DMA传输"
    ],
    "answer": "参考答案：①定义内存变量接收外设数据；②使能DMA1时钟（RCC_AHBPeriphClockCmd(RCC_AHBPeriph_DMA1,ENABLE)）；③配置DMA1，把ADC1数据寄存器的数据传输给内存变量（DMA_Init）；④激活ADC1对应的通道DMA1_Channel1（DMA_Cmd）；⑤激活配置ADC的DMA传输（ADC_DMACmd，非常重要）；⑥直接使用变量的值，不必再从寄存器中读取。\n解析：最易漏的是第⑤步ADC_DMACmd：只开DMA_Cmd，ADC不会主动发出DMA搬运请求。"
  },
  {
    "id": "emb171",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "choice",
    "question": "关于I2C总线，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "是全双工同步数据传送"
      },
      {
        "key": "B",
        "text": "由摩托罗拉公司推出"
      },
      {
        "key": "C",
        "text": "SCL是时钟线、SDA是数据线，是半双工同步数据传送"
      },
      {
        "key": "D",
        "text": "数据传输以位为单位"
      }
    ],
    "answerKey": "C",
    "answer": "C. SCL是时钟线、SDA是数据线，是半双工同步数据传送\n解析：I2C由飞利浦提出，SCL+SDA两线、半双工同步；SPI才是摩托罗拉的全双工总线。"
  },
  {
    "id": "emb172",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "choice",
    "question": "I2C总线在快速模式下的数据传输速率可达（ ）。",
    "options": [
      {
        "key": "A",
        "text": "100kbit/s"
      },
      {
        "key": "B",
        "text": "400kbit/s"
      },
      {
        "key": "C",
        "text": "3.4Mbit/s"
      },
      {
        "key": "D",
        "text": "18Mbit/s"
      }
    ],
    "answerKey": "B",
    "answer": "B. 400kbit/s\n解析：略"
  },
  {
    "id": "emb173",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "choice",
    "question": "SPI协议中用于寻址的方式是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "7位设备地址"
      },
      {
        "key": "B",
        "text": "SS片选信号线（拉低选中该从设备）"
      },
      {
        "key": "C",
        "text": "广播地址"
      },
      {
        "key": "D",
        "text": "MISO数据线"
      }
    ],
    "answerKey": "B",
    "answer": "B. SS片选信号线（拉低选中该从设备）\n解析：SPI靠片选线寻址（拉低SS选中从机），没有设备地址；7位地址是I2C的寻址方式。"
  },
  {
    "id": "emb174",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "choice",
    "question": "关于SPI的CPOL和CPHA，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "CPOL指数据采样的时刻"
      },
      {
        "key": "B",
        "text": "CPHA=0时，数据线上的信号在SCK的奇数边沿被采样"
      },
      {
        "key": "C",
        "text": "CPHA=1时，数据线上的信号在SCK的奇数边沿被采样"
      },
      {
        "key": "D",
        "text": "CPOL=0时，SCK在空闲状态为高电平"
      }
    ],
    "answerKey": "B",
    "answer": "B. CPHA=0时，数据线上的信号在SCK的奇数边沿被采样\n解析：CPOL决定空闲时SCK电平（0为低），CPHA决定采样边沿（0为奇数边沿采样，1为偶数边沿）。"
  },
  {
    "id": "emb175",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "choice",
    "question": "STM32F103RBT6的I2C1引脚是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "PB6（SCL）、PB7（SDA）"
      },
      {
        "key": "B",
        "text": "PB10（SCL）、PB11（SDA）"
      },
      {
        "key": "C",
        "text": "PA4、PA5"
      },
      {
        "key": "D",
        "text": "PB12、PB13"
      }
    ],
    "answerKey": "A",
    "answer": "A. PB6（SCL）、PB7（SDA）\n解析：略"
  },
  {
    "id": "emb176",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "fill",
    "question": "I2C总线上的每一个设备都对应一个唯一的地址，大多数从设备的地址是______位的。",
    "answers": [
      "7"
    ],
    "answer": "7\n解析：略"
  },
  {
    "id": "emb177",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "fill",
    "question": "I2C总线上数据的传输必须以一个______信号作为开始条件，以一个结束信号作为传输的停止条件，这两个信号总是由主设备产生。",
    "answers": [
      "起始"
    ],
    "answer": "起始\n解析：略"
  },
  {
    "id": "emb178",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "fill",
    "question": "SPI协议是由______（写公司名称）提出的通讯协议，是一种高速全双工的通信总线。",
    "answers": [
      "摩托罗拉"
    ],
    "answer": "摩托罗拉\n解析：略"
  },
  {
    "id": "emb179",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "fill",
    "question": "由CPOL及CPHA的不同状态，SPI分成了四种模式，实际中采用较多的是模式______和模式______。",
    "answers": [
      "0",
      "3"
    ],
    "answer": "1. 0\n2. 3\n解析：略"
  },
  {
    "id": "emb180",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "fill",
    "question": "STM32的SPI时钟频率最大为______。",
    "answers": [
      "fpclk/2"
    ],
    "answer": "fpclk/2\n解析：略"
  },
  {
    "id": "emb181",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "judge",
    "question": "I2C总线在总线空闲状态时，SCL和SDA都保持着高电平。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb182",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "judge",
    "question": "I2C是多主机总线，每个设备都可以成为主机，但任一时刻只能有一个主机。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb183",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "judge",
    "question": "SPI协议中每个从设备都有独立的SS信号线，有多少个从设备就有多少条片选信号线。（ ）",
    "answerKey": "T",
    "answer": "正确\n解析：略"
  },
  {
    "id": "emb184",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "judge",
    "question": "SPI通讯以SS线置高电平为开始信号，以SS线被拉低作为结束信号。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：SPI以SS拉低开始、拉高结束，方向与I2C不同，正好写反了。"
  },
  {
    "id": "emb185",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "judge",
    "question": "MISO上数据的方向是主机到从机。（ ）",
    "answerKey": "F",
    "answer": "错误\n解析：MOSI=Master Out Slave In（主机到从机），MISO=Master In Slave Out（从机到主机）。"
  },
  {
    "id": "emb186",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "code",
    "question": "简述I2C总线主设备向从设备写一个字节数据的主要过程。",
    "answers": [
      "起始信号：SCL高电平时SDA由高到低跳变",
      "8位按高位在前传输，最后从机拉低SDA回应答位",
      "停止信号：SCL高电平时SDA由低到高跳变"
    ],
    "answer": "参考答案：总线空闲时SCL和SDA保持高电平；主设备发起起始信号（SCL为高电平而SDA由高到低的跳变）；主设备在SCL线上产生时钟脉冲，每个时钟脉冲在SDA线上传输一个数据位（SCL=0时SDA送数据，SCL=1表示发送完1bit）；8bit按从高到低的顺序传输完毕后，从设备将SDA拉低，回传一个应答位，才认为一个字节真正传输完成；最后主设备发起结束信号（SCL为高电平而SDA由低到高的跳变）。\n解析：按时序抓“起始→8位数据(MSB先)→从机ACK→停止”，起始和停止都发生在SCL为高时SDA跳变。"
  },
  {
    "id": "emb187",
    "chapter": "第11章 总线通信方式：IIC与SPI",
    "type": "code",
    "question": "简述SPI的四种通讯模式及其CPOL、CPHA取值，并说明主机与从机通讯时对模式的要求。",
    "answers": [
      "CPOL=0空闲低电平，CPOL=1空闲高电平；CPHA=0奇数边沿采样，CPHA=1偶数边沿采样",
      "常用模式0（0,0）和模式3（1,1）",
      "主机与从机必须工作在相同模式下才能正常通讯"
    ],
    "answer": "参考答案：四种模式由CPOL与CPHA组合而成：模式0（CPOL=0、CPHA=0，空闲时SCK为低电平，奇数边沿采样）、模式1（CPOL=0、CPHA=1，空闲时SCK为低电平，偶数边沿采样）、模式2（CPOL=1、CPHA=0，空闲时SCK为高电平，奇数边沿采样）、模式3（CPOL=1、CPHA=1，空闲时SCK为高电平，偶数边沿采样）。主机与从机需要工作在相同的模式下才可以正常通讯，实际中采用较多的是模式0与模式3。\n解析：CPOL定空闲电平、CPHA定采样时刻，两者组合成4种模式；主从模式不一致就无法正常通信。"
  }
];
