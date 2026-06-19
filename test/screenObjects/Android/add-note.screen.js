class AddNoteScreen{
    get skipBtn(){
        return $('*//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/btn_start_skip"]');
    }

    get addNoteText(){
        return $('//*[@text="Add note"]');
    }

}

class FooterTest{
    get addNote(){
        return $('//*[@text="Add note"]');
    }
}

module.exports = new AddNoteScreen();
module.exports = new FooterTest();
