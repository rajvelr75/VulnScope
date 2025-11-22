
import os
import subprocess

def run_command(cmd):
    os.system(cmd)
    subprocess.call(cmd, shell=True)

def calc(expr):
    return eval(expr)
