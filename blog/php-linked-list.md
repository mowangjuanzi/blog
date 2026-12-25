---
date: 2018-04-24
---
# PHP 版链表的实现

下面使用 PHP 实现一个简单的单向链表，支持头尾插入、指定位置插入、删除和反转。

```php
<?php

class Node
{
    private $data;
    private $next = null;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function getData()
    {
        return $this->data;
    }

    public function getNext()
    {
        return $this->next;
    }

    public function setNext(?Node $next)
    {
        $this->next = $next;
    }
}

class LinkedList
{
    private int $size = 0;
    private ?Node $head = null;
    private ?Node $tail = null;

    public function getLength(): int
    {
        return $this->size;
    }

    public function addHead($element): void
    {
        $node = new Node($element);
        $node->setNext($this->head);
        $this->head = $node;

        if ($this->tail === null) {
            $this->tail = $node;
        }

        $this->size++;
    }

    public function addTail($element): void
    {
        $node = new Node($element);

        if ($this->tail === null) {
            $this->head = $this->tail = $node;
        } else {
            $this->tail->setNext($node);
            $this->tail = $node;
        }

        $this->size++;
    }

    /**
     * 在指定位置插入元素，索引从 0 开始，允许范围为 0 ~ size
     */
    public function add(int $index, $element): void
    {
        if ($index < 0 || $index > $this->size) {
            throw new \OutOfRangeException('插入位置无效或超出链表长度');
        }

        if ($index === 0) {
            $this->addHead($element);
            return;
        }

        if ($index === $this->size) {
            $this->addTail($element);
            return;
        }

        $prev = $this->get($index - 1);
        $node = new Node($element);
        $node->setNext($prev->getNext());
        $prev->setNext($node);
        $this->size++;
    }

    /**
     * 获取指定位置的节点，索引从 0 开始
     */
    public function get(int $index): Node
    {
        if ($index < 0 || $index >= $this->size) {
            throw new \OutOfRangeException('索引超出链表长度');
        }

        $current = $this->head;
        for ($i = 0; $i < $index; $i++) {
            $current = $current->getNext();
        }

        return $current;
    }

    public function deleteFirst(): void
    {
        if ($this->size === 0) {
            throw new \UnderflowException('空链表，无元素可删除');
        }

        if ($this->size === 1) {
            $this->clear();
            return;
        }

        $this->head = $this->head->getNext();
        $this->size--;
    }

    public function deleteLast(): void
    {
        if ($this->size === 0) {
            throw new \UnderflowException('空链表，无元素可删除');
        }

        if ($this->size === 1) {
            $this->clear();
            return;
        }

        $prev = $this->get($this->size - 2);
        $prev->setNext(null);
        $this->tail = $prev;
        $this->size--;
    }

    public function deleteIndex(int $index): void
    {
        if ($index < 0 || $index >= $this->size) {
            throw new \OutOfRangeException('索引超出链表长度');
        }

        if ($index === 0) {
            $this->deleteFirst();
            return;
        }

        if ($index === $this->size - 1) {
            $this->deleteLast();
            return;
        }

        $prev = $this->get($index - 1);
        $prev->setNext($prev->getNext()->getNext());
        $this->size--;
    }

    public function reverse(): void
    {
        $prev = null;
        $current = $this->head;
        $this->tail = $this->head;

        while ($current !== null) {
            $next = $current->getNext();
            $current->setNext($prev);
            $prev = $current;
            $current = $next;
        }

        $this->head = $prev;
    }

    public function clear(): void
    {
        $this->head = null;
        $this->tail = null;
        $this->size = 0;
    }

    public function printList(): string
    {
        $values = [];
        $current = $this->head;

        while ($current !== null) {
            $values[] = $current->getData();
            $current = $current->getNext();
        }

        return implode('->', $values);
    }
}
```

使用示例：

```php
$list = new LinkedList();
$list->addTail(1);
$list->addTail(3);
$list->addHead(0);
$list->add(2, 2);

echo $list->printList() . "\n"; // 0->1->2->3

$list->deleteFirst();
$list->deleteLast();
$list->deleteIndex(0);
echo $list->printList() . "\n"; // 2

$list->reverse();
echo $list->printList() . "\n"; // 2

echo $list->getLength() . "\n"; // 1
```
